

var color;
var fontFamily; 
var fontSize; 
var quoteText;
var chosenImage;
var previousImage = "Waterfall";


//The purpose of this event is to set the Background color so that users can design their quote
//The funciton of this event is to take the inputed color and output it as the background color of the quote box.
onEvent("colorInput", "change", function( ) {
  color = getText("colorInput"); 
  setProperty("colorOutput", "background-color", color);
  updateScreen();
});

//The purpose of this event is to set the Font Family of the quote so that users can chose their font type to match their design. 
//The function of this event is to take the inputed fontFamily and output it to the quote text so that it matches the inputed font.
onEvent("fontFamilyInput", "change", function( ) {
  fontFamily = getText("fontFamilyInput"); 
  setProperty("quoteOutput", "font-family", fontFamily);
  updateScreen();
}); 
 
// The purpose of this event is to set the font size so that users can adjust the size to their needs. 
//The function of this event is to take the inputed font size number from the size bar 
//and output the change the size of the quote font. 
onEvent("fontSizeInput", "change", function( ) {
  fontSize = getNumber("fontSizeInput");
  setProperty("quoteOutput", "font-size", fontSize);
  updateScreen();
}); 
//The purpose of this event is to be able to output the inputed quote on to the screen so that users can make a pretty quote poster.\
//The funciton of this event is to take the inputed text from the user and output it onto the poster part of the screen.
onEvent("quoteInput", "input", function( ) {
  quoteText = getText("quoteInput"); 
  setText("quoteOutput", quoteText);
  updateScreen();
});

//The purpose of this event is to set the background picture so that users can have a background that matches their design plans.
//The function of this event is that it takes the inputed background picture and makes that picture unhidden 
//this also sets the previous picture to hidden so that the correct picture is able to be seen.
onEvent("imageSelect", "change", function( ) {
  chosenImage = getText("imageSelect");
 if(chosenImage == "Waterfall"){
  setProperty(previousImage, "hidden", true);
  setProperty("Waterfall", "hidden", false);
  previousImage = "Waterfall";
 }
 
 if(chosenImage == "Rainbow"){
  setProperty(previousImage, "hidden", true);
  setProperty("Rainbow", "hidden", false);
  previousImage = "Rainbow";
 }
 
 if(chosenImage == "Unicorn"){
  setProperty(previousImage, "hidden", true);
  setProperty("Unicorn", "hidden", false);
  previousImage = "Unicorn";

 }
 
 if(chosenImage == "Sparkles"){
  setProperty(previousImage, "hidden", true);
  setProperty("Sparkles", "hidden", false);
  previousImage = "Sparkles";
 }
});

//The purpose of this function is to update the feedback screen when different combinations of background colors and font families are selected.
//The function of this funciton is to look at the inputed values of the font family and color and then output the correct feedback message. 
function updateScreen() {
if (color == "lightgreen" && fontFamily  == "Impact") {
  setText("feedbackOutput", "Very Fresh!");
}else if(color == "lavender" && fontFamily == "Times"){
  setText("feedbackOutput", "Time to Relax!");
} else{
  setText("feedbackOutput", "Stunning!");
}
}









