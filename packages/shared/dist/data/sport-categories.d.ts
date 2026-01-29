export declare const SPORT_CATEGORIES: {
    readonly STANDARD: {
        readonly id: "std";
        readonly label: "Standard Sports";
        readonly disciplines: readonly ["Football", "Basketball", "Tennis", "Volleyball", "Rugby", "Baseball", "Table Tennis", "Swimming", "Athletics"];
    };
    readonly WINTER: {
        readonly id: "wnt";
        readonly label: "Winter Sports";
        readonly disciplines: readonly ["Alpine Skiing", "Freestyle Skiing", "Snowboarding", "Ice Hockey", "Figure Skating", "Biathlon", "Curling", "Ski Jumping"];
    };
    readonly MOTORSPORT: {
        readonly id: "moto";
        readonly label: "Motorsport";
        readonly disciplines: readonly ["Formula 1", "NASCAR", "MotoGP", "WRC (Rally)", "IndyCar", "Endurance Racing", "Karting", "Drag Racing", "Drifting", "Motocross", "Supersteps", "Monster Trucks"];
    };
    readonly WATER_MOTOR: {
        readonly id: "h2o-moto";
        readonly label: "Water Motorsport";
        readonly disciplines: readonly ["F1 Powerboat", "Jet Ski Racing", "Offshore Powerboat", "SailGP", "America's Cup", "Hydroplane"];
    };
    readonly ADAPTIVE: {
        readonly id: "para";
        readonly label: "Paralympics & Adaptive";
        readonly disciplines: readonly ["Wheelchair Basketball", "Para Athletics", "Para Swimming", "Sitting Volleyball", "Wheelchair Rugby", "Para Cycling", "Boccia", "Goalball", "Para Ice Hockey", "Wheelchair Fencing"];
    };
    readonly EXTREME: {
        readonly id: "xtrm";
        readonly label: "Extreme & Action";
        readonly disciplines: readonly ["Skateboarding", "BMX", "Surfing", "Parachuting", "Base Jumping", "Parkour", "Rock Climbing"];
    };
    readonly CAR_CULTURE: {
        readonly id: "car";
        readonly label: "Automotive Culture";
        readonly disciplines: readonly ["Tuning", "Low Riders", "Custom Builds", "Car Meets", "Restomod", "Stance"];
    };
};
export type SportCategory = keyof typeof SPORT_CATEGORIES;
export type SportDiscipline = typeof SPORT_CATEGORIES[SportCategory]['disciplines'][number];
export declare const ALL_DISCIPLINES: ("Football" | "Basketball" | "Tennis" | "Volleyball" | "Rugby" | "Baseball" | "Table Tennis" | "Swimming" | "Athletics" | "Alpine Skiing" | "Freestyle Skiing" | "Snowboarding" | "Ice Hockey" | "Figure Skating" | "Biathlon" | "Curling" | "Ski Jumping" | "Formula 1" | "NASCAR" | "MotoGP" | "WRC (Rally)" | "IndyCar" | "Endurance Racing" | "Karting" | "Drag Racing" | "Drifting" | "Motocross" | "Supersteps" | "Monster Trucks" | "F1 Powerboat" | "Jet Ski Racing" | "Offshore Powerboat" | "SailGP" | "America's Cup" | "Hydroplane" | "Wheelchair Basketball" | "Para Athletics" | "Para Swimming" | "Sitting Volleyball" | "Wheelchair Rugby" | "Para Cycling" | "Boccia" | "Goalball" | "Para Ice Hockey" | "Wheelchair Fencing" | "Skateboarding" | "BMX" | "Surfing" | "Parachuting" | "Base Jumping" | "Parkour" | "Rock Climbing" | "Tuning" | "Low Riders" | "Custom Builds" | "Car Meets" | "Restomod" | "Stance")[];
