import {adjustWeight, calcError, data, predict} from "./linear";

function linearRegMSE() {

    let weightNum = 0.01;

    const birds = data.birds;

    let allBirdPredicts = [...birds].map(bird => {
        const birdPredict =  predict(bird.weight, weightNum);
        const error = calcError(bird.height, birdPredict);
        return {
            ...bird,
            birdPredict,
            error
        }
    });

    // calc error
    let error = allBirdPredicts.reduce((a, b) => a + b.error, 0) / allBirdPredicts.length;

    console.log("Height Predicted:", allBirdPredicts.map(b => b.birdPredict).toString(), "error:", error, "Actual Height:", birds.map(b => b.height).toString());

    while (error > 0) {

        weightNum = adjustWeight(error, weightNum);

        allBirdPredicts = [...birds].map(bird => {
            const birdPredict =  predict(bird.weight, weightNum);
            const error = calcError(bird.height, birdPredict);
            return {
                ...bird,
                birdPredict,
                error
            }
        });

        error = allBirdPredicts.reduce((a, b) => a + b.error, 0) / allBirdPredicts.length;

        console.log("Height Predicted:", allBirdPredicts.map(b => b.birdPredict).toString(), "error:", error, "Actual Height:", birds.map(b => b.height).toString());

    }

    console.log("Weight: ", weightNum);

}

linearRegMSE();
