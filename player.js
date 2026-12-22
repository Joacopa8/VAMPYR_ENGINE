export const player = {
    name: "Jonathan Harker",
    x: 0,
    y: 0,
    z: 0,
    speed: 3,
    move(dx, dz) {
        this.x += dx * this.speed;
        this.z += dz * this.speed;
    }
};
