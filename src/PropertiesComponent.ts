import { Shape, rectangle } from "./shapes.js";
import { ShapeSelectionEvent } from "./ShapeSelectionEvent.js";
import { ShapeSelectionListener } from "./ShapeSelectionListener.js";

/**
 * Displays the properties of the selected shapes and lets the user change them.
 * The style input is available for every selection. The width and height inputs
 * are available only when all the selected shapes are rectangles.
 * A change is applied either to all the selected shapes or to none of them.
 */
export class PropertiesComponent implements ShapeSelectionListener {

    // The currently selected shapes. Empty when nothing is selected.
    private _shapes: Shape[] = [];

    // The input used to edit the style of the selected shapes.
    private _input: HTMLInputElement;

    // The input used to edit the width of the selected rectangles.
    private _widthInput: HTMLInputElement;

    // The input used to edit the height of the selected rectangles.
    private _heightInput: HTMLInputElement;

    /**
     * Constructs and initializes a PropertiesComponent.
     * 
     * @param input the input element used to edit the style.
     * 
     * @param widthInput the input element used to edit the width of rectangles.
     * 
     * @param heightInput the input element used to edit the height of rectangles.
     */
    constructor(input: HTMLInputElement, widthInput: HTMLInputElement, heightInput: HTMLInputElement) {
        this._input = input;
        this._widthInput = widthInput;
        this._heightInput = heightInput;

        this._input.disabled = true;
        this._widthInput.disabled = true;
        this._heightInput.disabled = true;

        this._input.addEventListener("change", () => {
            this._shapes.forEach(shape => shape.style = this._input.value);
        });

        this._widthInput.addEventListener("change", () => {
            const width = this._widthInput.valueAsNumber;
            const rectangles = this.getSelectedRectangles();

            // The value is validated first so that either all rectangles are changed or none.
            if (rectangles.length > 0 && width > 0) {
                rectangles.forEach(r => r.width = width);
            }
            this.updateSizeInputs();
        });

        this._heightInput.addEventListener("change", () => {
            const height = this._heightInput.valueAsNumber;
            const rectangles = this.getSelectedRectangles();

            if (rectangles.length > 0 && height > 0) {
                rectangles.forEach(r => r.height = height);
            }
            this.updateSizeInputs();
        });
    }

    /**
     * Updates the inputs when the selected shapes change.
     * 
     * @param event the event containing the selected shapes.
     */
    public shapeSelected(event: ShapeSelectionEvent): void {
        this._shapes = event.shapes;
        this._input.disabled = this._shapes.length === 0;
        this._input.value = this.commonValue(this._shapes.map(s => s.style));
        this.updateSizeInputs();
    }

    /**
     * Gets the selected shapes as rectangles.
     * 
     * @returns the selected rectangles, or an empty list if any selected shape is not a rectangle.
     */
    private getSelectedRectangles(): rectangle[] {
        const rectangles = this._shapes.filter(s => s instanceof rectangle) as rectangle[];
        return rectangles.length === this._shapes.length ? rectangles : [];
    }

    /**
     * Enables the width and height inputs only if all selected shapes are rectangles
     * and shows their size if it is the same for all of them.
     */
    private updateSizeInputs(): void {
        const rectangles = this.getSelectedRectangles();
        const enabled = rectangles.length > 0;

        this._widthInput.disabled = !enabled;
        this._heightInput.disabled = !enabled;
        this._widthInput.value = this.commonValue(rectangles.map(r => String(r.width)));
        this._heightInput.value = this.commonValue(rectangles.map(r => String(r.height)));
    }

    /**
     * Finds the value shared by all the given values.
     * 
     * @param values the values to compare.
     * 
     * @returns the shared value, or an empty string if the list is empty or the values differ.
     */
    private commonValue(values: string[]): string {
        return values.length > 0 && values.every(v => v === values[0]) ? values[0] : "";
    }
}
