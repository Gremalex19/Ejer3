function palindromo(numero){
  let invertido=0;
  let og=numero;
  while(numero>0){
    resultado = numero % 10;
    numero = numero - resultado;
    numero = numero / 10;
    invertido= (invertido*10)+resultado;
  }

  if(invertido==og){
    return true;
  }else{
    return false;
  }

  console.log(invertido);

}
palindromo(123);