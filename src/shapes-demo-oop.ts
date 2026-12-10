import { ShapeViewer } from "./shape-viewer.js"
import { circle, rectangle, square, hexagon, rhombus } from "./shapes.js"

let shapeViewer: ShapeViewer = new ShapeViewer(document.getElementById("myCanvas") as HTMLCanvasElement)
/*
Finilandia
*/
shapeViewer.addShapes([
    new rectangle(371, 190, 420, 220, "#000000"),
    new rectangle(380, 200, 400, 200, "#ffffff"),
    
    new rectangle(380, 280, 400, 50, "#1a00ac"),
    new rectangle(480, 200, 50, 200, "#1a00ac"),
])
/*
ich liebe Dih
*/
shapeViewer.addShapes([
    new circle(200, 200, 50, "beige"),
    new circle(100, 200, 50, "beige"),
    new circle(150, 400, 40, "salmon"),
    new rectangle(110, 200, 80, 200, "beige")
])

/*
bestagon
*/
shapeViewer.addShapes([
    new hexagon(200, 500, 70, "GoldenRod"),
])

/*
smaragdih
*/
shapeViewer.addShapes([
    new rhombus(450, 480, 100, 100, "Chartreuse"),
])