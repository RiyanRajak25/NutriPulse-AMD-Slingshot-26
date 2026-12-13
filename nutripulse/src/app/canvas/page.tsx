"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, useDraggable, useDroppable } from "@dnd-kit/core";
import { Plus, Trash2 } from "lucide-react";
import gsap from "gsap";
import { AppHeader } from "@/components/AppHeader";
import { PageShell } from "@/components/PageShell";
import { calculateMacros } from "@/lib/nutrition";
import type { FoodItem } from "@/types/nutrition";

const AVAILABLE_FOODS: FoodItem[] = [
  { id: "chicken", name: "Chicken Breast", protein: 31, carbs: 0, fat: 3.6 },
  { id: "rice", name: "Brown Rice", protein: 5, carbs: 45, fat: 1.6 },
  { id: "broccoli", name: "Broccoli", protein: 2.8, carbs: 6, fat: 0.3 },
  { id: "almonds", name: "Almonds", protein: 6, carbs: 6, fat: 14 },
];

function DraggableFood({
  food,
  onAdd,
}: {
  food: FoodItem;
  onAdd: (food: FoodItem) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: food.id,
    data: food,
  });
  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`pantry-item${isDragging ? " is-dragging" : ""}`}
    >
      <button
        type="button"
        className="drag-handle"
        aria-label={`Drag ${food.name} to the plate`}
        {...listeners}
        {...attributes}
      >
        <span aria-hidden="true">::</span>
      </button>
      <div className="pantry-copy">
        <strong>{food.name}</strong>
        <span>P {food.protein}g · C {food.carbs}g · F {food.fat}g</span>
      </div>
      <button type="button" className="add-button" onClick={() => onAdd(food)} aria-label={`Add ${food.name}`}>
        <Plus aria-hidden="true" size={18} />
      </button>
    </div>
  );
}

export default function MacroCanvasPage() {
  const [plateItems, setPlateItems] = useState<FoodItem[]>([]);
  const [logged, setLogged] = useState(false);
  const { isOver, setNodeRef } = useDroppable({ id: "plate" });

  const addFood = (food: FoodItem) => {
    setLogged(false);
    setPlateItems((current) => [...current, food]);
  };

  const removeFood = (index: number) => {
    setLogged(false);
    setPlateItems((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    if (event.over?.id !== "plate") return;
    const food = event.active.data.current as FoodItem | undefined;
    if (food) addFood(food);
  };

  const totals = calculateMacros(plateItems);

  const logMeal = () => {
    setLogged(true);
    gsap.fromTo(
      ".meal-status",
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.7)" },
    );
  };

  return (
    <PageShell>
      <AppHeader eyebrow="Meal builder" title="Macro Canvas" backLabel="Back" />

      <DndContext onDragEnd={handleDragEnd}>
        <section className="canvas-grid" aria-label="Macro meal builder">
          <aside className="comic-card pantry-panel" aria-labelledby="pantry-title">
            <div className="card-heading">
              <h2 id="pantry-title">The pantry</h2>
              <span>{AVAILABLE_FOODS.length} foods</span>
            </div>
            <div className="pantry-list">
              {AVAILABLE_FOODS.map((food) => (
                <DraggableFood key={food.id} food={food} onAdd={addFood} />
              ))}
            </div>
          </aside>

          <div className="plate-column">
            <div
              ref={setNodeRef}
              className={`plate-dropzone${isOver ? " is-over" : ""}`}
              aria-label="Meal plate drop zone"
            >
              {plateItems.length === 0 ? (
                <div className="plate-empty">
                  <strong>Build your plate</strong>
                  <span>Drag or add foods from the pantry</span>
                </div>
              ) : (
                <div className="plate-items">
                  {plateItems.map((item, index) => (
                    <div className="plate-item" key={`${item.id}-${index}`}>
                      <div>
                        <strong>{item.name}</strong>
                        <span>P {item.protein}g · C {item.carbs}g · F {item.fat}g</span>
                      </div>
                      <button type="button" onClick={() => removeFood(index)} aria-label={`Remove ${item.name}`}>
                        <Trash2 aria-hidden="true" size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="totals-card" aria-live="polite">
              <dl className="totals-grid">
                <div><dt>Calories</dt><dd>{Math.round(totals.calories)}</dd></div>
                <div><dt>Protein</dt><dd>{totals.protein.toFixed(1)}g</dd></div>
                <div><dt>Carbs</dt><dd>{totals.carbs.toFixed(1)}g</dd></div>
                <div><dt>Fat</dt><dd>{totals.fat.toFixed(1)}g</dd></div>
              </dl>
              {plateItems.length > 0 ? (
                <button type="button" className="log-button" onClick={logMeal}>
                  {logged ? "Meal logged" : "Log this meal"}
                </button>
              ) : null}
              {logged ? <p className="meal-status" role="status">Meal added to today&apos;s log.</p> : null}
            </div>
          </div>
        </section>
      </DndContext>
    </PageShell>
  );
}
