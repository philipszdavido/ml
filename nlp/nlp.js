const dataset = [
    { text: "hello", label: "greeting" },
    { text: "hi", label: "greeting" },
    { text: "how are you", label: "greeting" },

    { text: "bye", label: "goodbye" },
    { text: "see you later", label: "goodbye" },

    { text: "what is your name", label: "name" },
];

const responses = {
    greeting: ["Hello!", "Hi there!", "Hey 👋"],
    goodbye: ["Goodbye!", "See you!", "Bye 👋"],
    name: ["I'm your AI buddy 🤖"],
};

function tokenize(text) {
    return text.toLowerCase().split(/\s+/);
}

function buildVocab(data) {
    const vocab = new Set();

    data.forEach(item => {
        tokenize(item.text).forEach(word => vocab.add(word));
    });

    return Array.from(vocab);
}

// 🧩 Part 2: Inverse Document Frequency (IDF)
//
// IDF measures:
//
//     “How rare is this word across all documents?”
// Formula
// IDF(w)=log(
//     df(w)
// N
// 	​
//
// )
//
// Where:
//
//     N = total documents
// df(w) = number of documents containing word
//
// IDF(w)=log(
//     df(w)
// N
// 	​
//
// )
function computeIDF(data, vocab) {
    const N = data.length;
    const idf = {};

    vocab.forEach(word => {
        let df = 0;

        data.forEach(item => {
            if (tokenize(item.text).includes(word)) df++;
        });

        idf[word] = Math.log((N + 1) / (df + 1)) + 1;
    });

    return idf;
}

console.log(computeIDF(dataset, buildVocab(dataset)));

function vectorize(text, vocab, idf) {
    const tokens = tokenize(text);
    const counts = {};

    tokens.forEach(t => {
        counts[t] = (counts[t] || 0) + 1;
    });

    return vocab.map(word => {
        const tf = (counts[word] || 0) / tokens.length;
        return tf * idf[word];
    });
}

function sigmoid(x) {
    return 1 / (1 + Math.exp(-x));
}

function initWeights(size) {
    return Array(size).fill(0).map(() => Math.random());
}

function train(data, vocab, idf, epochs = 200, lr = 0.1) {
    const labels = [...new Set(data.map(d => d.label))];

    const models = {};

    labels.forEach(label => {
        let weights = initWeights(vocab.length);
        let bias = 0;

        for (let e = 0; e < epochs; e++) {
            data.forEach(item => {
                const x = vectorize(item.text, vocab, idf);
                const y = item.label === label ? 1 : 0;

                const z = x.reduce((sum, v, i) => sum + v * weights[i], 0) + bias;
                const pred = sigmoid(z);
                const error = pred - y;

                // update
                weights = weights.map((w, i) => w - lr * error * x[i]);
                bias -= lr * error;
            });
        }

        models[label] = { weights, bias };
    });

    return models;
}

function predict(text, models, vocab, idf) {
    const x = vectorize(text, vocab, idf);

    let bestLabel = null;
    let bestScore = -Infinity;

    for (const label in models) {
        const { weights, bias } = models[label];

        const z = x.reduce((sum, v, i) => sum + v * weights[i], 0) + bias;
        const score = sigmoid(z);

        if (score > bestScore) {
            bestScore = score;
            bestLabel = label;
        }
    }

    return bestLabel;
}

function chat(input, models, vocab, idf) {
    const intent = predict(input, models, vocab, idf);
    const possible = responses[intent] || ["I don't understand 😅"];

    return possible[Math.floor(Math.random() * possible.length)];
}

// const vocab = buildVocab(dataset);
// const idf = computeIDF(dataset, vocab);
// const models = train(dataset, vocab, idf);

// console.log(chat("hello", models, vocab, idf));
// console.log(chat("what is your name", models, vocab, idf));
// console.log(chat("bye", models, vocab, idf));
