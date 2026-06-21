const CvcOut = document.getElementById('cvc_output')
const NumberOut = document.getElementById('number_output')
const NameOut = document.getElementById('name_output')
const MonthOut = document.getElementById('month_output')
const YearOut = document.getElementById('year_output')
const NameIn = document.getElementById('name_input')
const NumberIn = document.getElementById('number_input')
const MonthIn = document.getElementById('month_input')
const YearIn = document.getElementById('year_input')
const CvcIn = document.getElementById('cvc_input')
const NameError = document.getElementById('name_error');
const NumberBlankError = document.getElementById('number_blank_error');
const NumberError = document.getElementById('number_error');
const DateError = document.getElementById('date_error');
const CvcError = document.getElementById('cvc_error');
const NameInvalid = document.getElementById('name_invalid');
const NumberInvalid = document.getElementById('number_invalid');
const DateInvalid = document.getElementById('date_invalid');
const CvcInvalid = document.getElementById('cvc_invalid');
const Btn = document.getElementById('btn');
let mood ='confirm'

function Show(){
   
    NumberIn.addEventListener("input", () => {
    let value = NumberIn.value.replace(/\s/g, ""); // remove existing spaces
    value = value.replace(/(\d{4})(?=\d)/g, "$1 "); // add space every 4 digits
    NumberIn.value = value;
});
   if(NumberIn.value != ''){  NumberOut.innerText = NumberIn.value }
   if(NameIn.value != ''){ NameOut.innerHTML = NameIn.value }
   if(MonthIn.value != ''){ MonthOut.innerHTML = MonthIn.value }
   if(YearIn.value != ''){ YearOut.innerHTML = YearIn.value }
   if(CvcIn.value != ''){ CvcOut.innerText = CvcIn.value }

}


Btn.onclick = function(){
    const cardNumber = NumberIn.value.replace(/\s/g, '')
    //blank
    if(NameIn.value == ''){
        NameError.classList.remove('hide')
        NameIn.classList.add('input_error')
    }else{
        NameError.classList.add('hide')
        NameIn.classList.remove('input_error')
    }
    if(NumberIn.value == ''){
        NumberBlankError.classList.remove('hide')
        NumberIn.classList.add('input_error')
    }else{
        NumberBlankError.classList.add('hide')
        NumberIn.classList.remove('input_error')        
    }
    if(MonthIn.value == '' || YearIn.value == ''){
        DateError.classList.remove('hide')
        if(MonthIn.value == ''){MonthIn.classList.add('input_error')}
        if(YearIn.value == ''){YearIn.classList.add('input_error')}
    }else{
        DateError.classList.add('hide')
        MonthIn.classList.remove('input_error')
        YearIn.classList.remove('input_error')        
    }
    if(CvcIn.value == ''){
        CvcError.classList.remove('hide');
        CvcIn.classList.add('input_error');
    }else{
        CvcError.classList.add('hide');
        CvcIn.classList.remove('input_error');
    }
    // number check
    if (!/^\d+$/.test(cardNumber)) {
    NumberError.classList.remove('hide');
    }else{
    NumberError.classList.add('hide');        
    }
    //valididty

    if(!NameIn.checkValidity()){
        NameInvalid.classList.remove('hide')
        NameIn.classList.add('input_error')
    }else{
        NameInvalid.classList.add('hide')
        NameIn.classList.remove('input_error')
    }
    if(!NumberInvalid.checkValidity()){
        NumberInvalid.classList.remove('hide')
        NumberIn.classList.add('input_error')
    }else{
        NumberInvalid.classList.add('hide')
        NumberIn.classList.remove('input_error')        
    }
    if(!MonthIn.checkvalidity() || !YearIn.checkvalidity()){
        DateInvalid.classList.remove('hide')
        if(!MonthIn.checkvalidity() ){MonthIn.classList.add('input_error')}
        if(!YearIn.checkvalidity() ){YearIn.classList.add('input_error')}
    }else{
        DateInvalid.classList.add('hide')
        MonthIn.classList.remove('input_error')
        YearIn.classList.remove('input_error')        
    }
    if(CvcIn.checkvalidity()){
        CvcInvalid.classList.remove('hide');
        CvcIn.classList.add('input_error');
    }else{
        CvcInvalid.classList.add('hide');
        CvcIn.classList.remove('input_error');
    }   
}