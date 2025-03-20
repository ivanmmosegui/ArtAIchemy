export class CanvasObject {
    type: string;
    left: number;
    top: number;
    fill: string;
    width: number;
    height: number;

    constructor(type: string, left: number, top: number, fill: string, width: number, height: number) {
        this.type = type;
        this.left = left;
        this.top = top;
        this.fill = fill;
        this.width = width;
        this.height = height;
    }

    getType(): string {
        return this.type;
    }

    getLeft(): number {
        return this.left;
    }

    getTop(): number {
        return this.top;
    }

    getFill(): string {
        return this.fill;
    }

    getWidth(): number {
        return this.width;
    }

    getHeight(): number {
        return this.height;
    }
}
