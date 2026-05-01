// y = mx + c

export const data = {
    "birds": [
        {
            height: 90,
            weight: 30
        },
        {
            height: 50,
            weight: 25
        },
        {
            height: 40,
            weight: 20
        },
        {
            height: 30,
            weight: 15
        },
        {
            "height": 20,
            weight: 10
        },
        {
            "height": 10,
            weight: 5
        }
    ]
};

export function calcError(actual: number, predicted: number) {
    return actual - predicted;
}

export function adjustWeight(error: number, weight: number) {
    if (error === 0) {
        return weight;
    }

    weight = weight + 0.01;

    return weight;
}

export function predict(birdWeight: number, m: number) {
    return m * birdWeight;
}

const _test = {
    height: 40,
    weight: 20
}

function linearReg() {
    let weightNum = 0.01;

    const { height, weight} = _test;

    let heightPredicted = predict(weight, weightNum);

    let error = calcError(height, heightPredicted);

    console.log("Height Predicted:", heightPredicted, "error:", error, "Actual Height:", height);

    while (error > 0) {

        weightNum = adjustWeight(error, weightNum);

        heightPredicted = predict(weight, weightNum);

        error = calcError(height, heightPredicted);

        console.log("Height Predicted:", heightPredicted, "error:", error, "Actual Height:", height);

    }

    console.log("Weight: ", weightNum);

}

// linearReg();

