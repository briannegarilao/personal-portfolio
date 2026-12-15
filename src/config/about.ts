export const about = {
  statement:
    "I build data pipelines and automate the manual work around them, so messy files and APIs end up as tables people can check and trust.",
  principles: [
    {
      title: "Keep what arrived",
      detail:
        "Raw data stays as the source sent it, so a wrong transformation can be traced and rebuilt.",
    },
    {
      title: "Make reruns safe",
      detail:
        "Merges and upserts on real keys, so running a load twice does not create duplicates.",
    },
    {
      title: "Test, then state the limits",
      detail:
        "Keys, relationships and totals get checked, and what is not covered gets written down.",
    },
  ],
  education: {
    course: "BS Computer Science, Major in Intelligent Systems",
    school: "De La Salle University - Dasmariñas",
  },
};
