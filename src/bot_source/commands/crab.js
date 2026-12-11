// Silly idea i gather of a youtube video link:
// https://www.youtube.com/watch?v=v1LhfT6PIOo&t

var clamp = (num, min, max) => Math.min(Math.max(num, min), max)

export default {
  data: {
    name: "crab",
    description: "How lucky are you, try out and get the most crabs!"
  },
  run: async function (interaction) {
    let str = "🦀";
    let random = Math.random() * 100;
    let successCount = 0;

    while (true) {
      var percentag = 20 + (5 * successCount);
      if (random > clamp(percentag, 20, 90)) {
        str += "🦀";
        random = Math.random() * 100;
        successCount++;
      } else {
        break;
      }
    }; successCount++;
    str = `<@${interaction.user.id}> Found ${successCount} crabs!\n` + str;

    interaction.editReply(str);
  }
};