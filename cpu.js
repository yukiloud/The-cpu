// ===== CPU ELECTRONICS MOD =====

// POWER SOURCE
elements.cpu_power = {
    color: "#ffff55",
    category: "electronics",
    behavior: behaviors.WALL,
    conduct: 1
};

// WIRE
elements.cpu_wire = {
    color: "#666666",
    category: "electronics",
    conduct: 1,
    behavior: behaviors.WALL
};

// CPU
elements.cpu_chip = {
    color: "#00ffcc",
    category: "electronics",
    conduct: 1,
    properties: {
        active: false
    },
    tick(pixel) {
        pixel.active = pixel.charge > 0;
    }
};

// RAM (1 BIT)
elements.cpu_ram = {
    color: "#0066ff",
    category: "electronics",
    conduct: 1,
    properties: {
        bit: 0
    },
    tick(pixel) {
        pixel.bit = pixel.charge > 0 ? 1 : 0;
    }
};

// GPU OUTPUT
elements.cpu_gpu = {
    color: "#aa00ff",
    category: "electronics",
    conduct: 1,
    tick(pixel) {
        if (pixel.charge > 0) {
            pixel.color = "#ffffff";
        } else {
            pixel.color = "#aa00ff";
        }
    }
};
