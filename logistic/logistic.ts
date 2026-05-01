// y = 1 / (1 + e^-x)

export function step(x: number) {
    return (1 / (1 + (Math.exp(-x))));
}

export function calcError(predicted: number, actual: number) {
    return actual - predicted;
}

const bugs = {
    ladybirds: [
        { width: 3, length: 1, actual: 0 },
        { width: 4, length: 1, actual: 0 },
        { width: 3, length: 2, actual: 0 },
    ],
    caterpillars: [
        { width: 1, length: 3, actual: 1 },
        { width: 1, length: 4, actual: 1 },
        { width: 2, length: 3, actual: 1 },
    ]
}

function predict(w1: number, width: number, w2: number, length: number, bias: number) {
    // z = w1 * width + w2 * length + bias
    // pred = step(z)

    // ay + bx + c = 0
    // y = -(b/a)x + -(c/a)

    return ((w1 * width) + (w2 * length) + bias);

}

function train() {

    let bias = -1;
    // we want to predict if bug is ladybird

    // width contributes more to a bug being a ladybird
    let widthWeight = 0.9;

    // length contributes less
    let lengthWeight = 0.1;
    let learningRate = 0.2;

    const epochs = 100;

    const features = [...bugs.caterpillars, ...bugs.ladybirds];

    for (let i = 0; i < epochs; i++) {
        features.forEach((feat, i) => {

            const y_bar = predict(widthWeight, feat.width, lengthWeight, feat.length, bias);
            const predicted = step(y_bar);
            const error = calcError(predicted, feat.actual);
            // const adjust = learningRate * (error / feat.length);
            // widthWeight += adjust;
            // lengthWeight += adjust;

            widthWeight += learningRate * error * feat.width;
            lengthWeight += learningRate * error * feat.length;
            bias += learningRate * error;

            console.log(feat, y_bar, predicted, error, widthWeight, lengthWeight);

        })
        console.log("====================")
    }


}

train()
