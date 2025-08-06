
function forthescope() {
    if (true) {
      var variableVar = "Hey Var";
      let VariableLet = "Hello, im cherri's brother, Let";
      const VariableConst = "I'm a const, im not related to him";
      
      console.log(variableVar);
      console.log(VariableLet); 
      console.log(VariableConst); 
    }
    
    console.log(variableVar);    
  }
  
  forthescope();
  
  // var can be re-declarade as long as it has different contents
  var varVar = "first declaration";
  var varVar = "second declaration";
  
  let letVar = "first declaration";
  
  const constVar = "first declaration";

  

  varVar = "new value"; 
  letVar = "new value"; 
  
  const constVar2 = "initial value";
  
  console.log(hoistedVar);
  var hoistedVar = "I'm hoisted";
  

  let LetHoisted = "I'm hoisted but in TDZ";
  
  const hoistedConst = "I'm hoisted but in TDZ";
  
  var noInitialValueVar; 
  let noInitialValueLet; 
