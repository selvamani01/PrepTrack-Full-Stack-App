const analyzeWeakness = (records) => {
  if (!records.length) {
    return {
      weakTopic: "No data",
      weakSubject: "No data",
      suggestion: "Start practicing"
    };
  }

  const topicFails = {};
  const subjectCount = {};

  records.forEach(rec => {
    // Count fails per topic
    if (rec.result === "Fail") {
      topicFails[rec.topic] = (topicFails[rec.topic] || 0) + 1;
    }

    // Count subject frequency
    subjectCount[rec.subject] = (subjectCount[rec.subject] || 0) + 1;
  });

  // Most failed topic
  let weakTopic = "None";
  let maxFails = 0;
  for (let topic in topicFails) {
    if (topicFails[topic] > maxFails) {
      maxFails = topicFails[topic];
      weakTopic = topic;
    }
  }

  // Least practiced subject
  let weakSubject = Object.keys(subjectCount).reduce((a, b) =>
    subjectCount[a] < subjectCount[b] ? a : b
  );

  return {
    weakTopic,
    weakSubject,
    suggestion: `Focus more on ${weakTopic} in ${weakSubject}`
  };
};

module.exports = analyzeWeakness;