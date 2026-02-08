/*

Ans 2: OTP Validation

*/


const OTP = "ph-12345";

function validOtp(OTP){

   if (typeof OTP !== 'string'){
  return "Invalid";
  }
  
  if(OTP.length !== 8) {
    return false;
  }
   else if (OTP[0] !== "p" || OTP[1] !== "h" || OTP[2] !== "-"){
    return false;
  }

else{
    return true;
}
}
console.log(validOtp(OTP));
