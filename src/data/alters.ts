export type AlterInfo = {
  id: string;
  name: string;
  backgroundColor: string;
  animated?: boolean;
}

export namespace Alters {
  export const ALL: AlterInfo[] = [
    {id: "shimmer", name: "Shimmer", backgroundColor: "#000000", animated: true},
    {id: "kate", name: "Kate", backgroundColor: "#000000"},
    {id: "kaylin", name: "Kaylin", backgroundColor: "#3666ff"},
    {id: "aura", name: "Aura", backgroundColor: "#d839ff"},
    {id: "clover", name: "Clover", backgroundColor: "#00ab00"},
    {id: "ruby", name: "Ruby", backgroundColor: "#BE2627"},
    {id: "jaden", name: "Jaden", backgroundColor: "#03750F"},
    {id: "topaz", name: "Topaz", backgroundColor: "#0A76B4"},
    {id: "sapphire", name: "Sapphire", backgroundColor: "#0F20BB"},
    {id: "haley", name: "Haley", backgroundColor: "#ce4b00"},
    {id: "audrey", name: "Audrey", backgroundColor: "#b62088"},
    {id: "stella", name: "Stella", backgroundColor: "#F45DE8"},
    {id: "constellation", name: "Constellation", backgroundColor: "#49009C"},
    {id: "ivy", name: "Ivy", backgroundColor: "#01A00A"},
    {id: "thorne", name: "Thorne", backgroundColor: "#004688"},
    {id: "selee", name: "Selee", backgroundColor: "#28089b"},
    {id: "amber", name: "Amber", backgroundColor: "#c58900"},
    {id: "ripple", name: "Ripple", backgroundColor: "#0076fb"},
    {id: "june", name: "June", backgroundColor: "#ff4fb0"},
    {id: "jamie", name: "Jamie", backgroundColor: "#00b964"},
    {id: "paige", name: "Paige", backgroundColor: "#009fef"},
    {id: "ellie", name: "Ellie", backgroundColor: "#6f39ff"},
    {id: "iris", name: "Iris", backgroundColor: "#0070ff"},
    {id: "petal", name: "Petal", backgroundColor: "#9e67ff"},
    {id: "nao", name: "Nao", backgroundColor: "#7b05ff"},
    {id: "abigail", name: "Abigail", backgroundColor: "#f13e00"},
    {id: "jenny", name: "Jenny", backgroundColor: "#0059e7"},
    {id: "maeve", name: "Maeve", backgroundColor: "#00bfb2"},
    {id: "mille", name: "Mille", backgroundColor: "#ec5000"},
    {id: "claire", name: "Claire", backgroundColor: "#00a857"},
    {id: "aiya", name: "Aiya", backgroundColor: "#0073fa"},
    {id: "tel", name: "Tel", backgroundColor: "#ff0044"},
    {id: "ori", name: "Ori", backgroundColor: "#00cca4"},
    {id: "takara", name: "Takara", backgroundColor: "#00af55"},
    {id: "adrianna", name: "Adrianna", backgroundColor: "#ff0000"},
    {id: "eden", name: "Eden", backgroundColor: "#ffb4ff"},
    {id: "other", name: "Other", backgroundColor: "#949494"},
  ]
}
