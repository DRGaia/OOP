import { Shape } from "./shapes.js";

/**
 * Defines the event that is fired when the selection of shapes changes.
 * The event contains the full list of currently selected shapes.
 */
export class ShapeSelectionEvent {

    // The currently selected shapes. Empty when nothing is selected.
    private _shapes: Shape[]

    /**
     * Constructs and initializes a ShapeSelectionEvent.
     * 
     * @param shapes the selected shapes. A single shape, or null when nothing is selected,
     * is also accepted for backward compatibility.
     */
    constructor(shapes: Shape | Shape[] | null) {
        if (Array.isArray(shapes)) {
            this._shapes = [...shapes]
        } else {
            this._shapes = shapes ? [shapes] : []
        }
    }

    /**
     * Gets the first selected shape. Kept for backward compatibility.
     * 
     * @returns the first selected shape, or null if no shape is selected.
     */
    public get shape(): Shape | null {
        return this._shapes.length > 0 ? this._shapes[0] : null
    }

    /**
     * Gets all the selected shapes.
     * 
     * @returns a copy of the list of selected shapes. The list is empty if no shape is selected.
     */
    public get shapes(): Shape[] {
        return [...this._shapes]
    }
}
