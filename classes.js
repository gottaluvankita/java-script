class rectangle {
    constructor(width, height, color) {
        this.width = width;
        this.height = height;
        this.color = color;
    }

    area() {
        const area = this.width * this.height;
        return area;
    }

    paint() {
        console.log("painting with color ${this.color}");

    }
}

const rect= new rectangle(10, 20, "red");
const area = rect.area();
rect.paint();   
console.log("Area of rectangle is: " + area);