 function suma(){ 
          const N1=parseFloat(document.getElementById("N1").value);
          const N2=parseFloat(document.getElementById("N2").value);
          let res=N1+N2;
          document.getElementById("res").value=res;
        }
       function resta(){ 
          const N1=parseFloat(document.getElementById("N1").value);
          const N2=parseFloat(document.getElementById("N2").value);
          let res=N1-N2;
          document.getElementById("res").value=res;
        }
        function multiplicacion(){ 
        
         const N1=parseFloat(document.getElementById("N1").value);
          const N2=parseFloat(document.getElementById("N2").value);
          let res=N1*N2;
          document.getElementById("res").value=res;
        }
        function division(){ 
        
          const N1=parseFloat(document.getElementById("N1").value);
          const N2=parseFloat(document.getElementById("N2").value);
          if(N1==0&& N2==0){
            alert("No es posible dividir 0 entre 0 ingresa los numero nuevamente");
            return
          }
          let res=N1/N2;
          document.getElementById("res").value=res;
        }