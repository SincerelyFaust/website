"use client";

import { type MouseEvent, type PointerEvent, useRef } from "react";

type SwipeDirection = "left" | "right";

type SwipeOptions = Readonly<{
  onSwipe: (direction: SwipeDirection) => void;
  threshold?: number;
}>;

type SwipeStart = Readonly<{
  pointerId: number;
  x: number;
  y: number;
}>;

type SwipeHandlers<T extends HTMLElement> = Readonly<{
  onPointerDown: (event: PointerEvent<T>) => void;
  onPointerUp: (event: PointerEvent<T>) => void;
  onPointerCancel: (event: PointerEvent<T>) => void;
  onLostPointerCapture: (event: PointerEvent<T>) => void;
  onClickCapture: (event: MouseEvent<T>) => void;
}>;

/** Detect a completed horizontal swipe without moving the content. */
export function useSwipe<T extends HTMLElement>({
  onSwipe,
  threshold = 48,
}: SwipeOptions): SwipeHandlers<T> {
  const start = useRef<SwipeStart | null>(null);
  const suppressClick = useRef<boolean>(false);

  function handlePointerDown(event: PointerEvent<T>): void {
    if (!event.isPrimary) {
      start.current = null;
      suppressClick.current = true;
      return;
    }

    start.current = null;
    suppressClick.current = false;
    if (event.button !== 0) return;

    // Leave scrollable commands, editable text and form controls alone.
    if (!(event.target instanceof Element)) return;
    if (event.target.closest("code, input, textarea, select, [contenteditable]")) return;

    // Touch and pen have implicit pointer capture. For mouse drags, avoid
    // interfering with links, buttons, and their native click behavior.
    if (event.pointerType === "mouse") {
      if (event.target.closest("a, button")) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    start.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event: PointerEvent<T>): void {
    const gesture = start.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    start.current = null;

    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy) * 1.5) return;

    // Prevent a swipe that started on a link from also activating it.
    suppressClick.current = true;
    onSwipe(dx < 0 ? "left" : "right");
  }

  function cancelPointer(event: PointerEvent<T>): void {
    if (start.current?.pointerId === event.pointerId) start.current = null;
  }

  function handleClickCapture(event: MouseEvent<T>): void {
    // Keyboard and assistive-technology activations must remain available.
    if (!suppressClick.current || event.detail === 0) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return {
    onPointerDown: handlePointerDown,
    onPointerUp: handlePointerUp,
    onPointerCancel: cancelPointer,
    onLostPointerCapture: cancelPointer,
    onClickCapture: handleClickCapture,
  };
}
