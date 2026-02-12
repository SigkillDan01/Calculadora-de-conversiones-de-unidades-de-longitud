$(document).ready(function() {

	if ($("#contenedor1").length > 0) {
		$("#contenedor1").hide();
		$("#contenedor").addClass("bordebajo");
		$(".menu > li").click(function(e){    
			return false;  
		});
	}});

function calcular() {
	if (document.forms[0].cantidad.value=="") {
		$( "#dialog1" ).dialog( "open" );
		document.forms[0].cantidad.focus();
	}
	else {
		varcantidad = cambiocoma(document.forms[0].cantidad.value);
		varuni1 = document.forms[0].uni1.value;
		varuni2 = document.forms[0].uni2.value;
		if (comprobar(varcantidad)) {
			$( "#dialog2" ).dialog( "open" );
			borrar();
			document.forms[0].cantidad.focus();
		}
		else {
			varcantidad = parseFloat(varcantidad);
			varcantidad1 = "";
			switch (varuni1) {
				case "kms":
					varcantidad = varcantidad*1000;
					break;
				case "hms":
					varcantidad = varcantidad*100;
					break;
				case "decams":
					varcantidad = varcantidad*100;
					break;
				case "metros":
					varcantidad = varcantidad;
					break;
				case "dms":
					varcantidad = varcantidad/10;
					break;
				case "cms":
					varcantidad = varcantidad/100;
					break;
				case "mms":
					varcantidad = varcantidad/1000;
					break;
				case "micms":
					varcantidad = varcantidad/1000000;
					break;
				case "nanoms":
					varcantidad = varcantidad/1000000000;
					break;
				case "millt":
					varcantidad = varcantidad*1609.34;
					break;
				case "millm":
					varcantidad = varcantidad*1852;
					break;
				case "pies":
					varcantidad = varcantidad*0.3048;
					break;
				case "pulg":
					varcantidad = varcantidad*0.0254;
					break;
				case "yarda":
					varcantidad = varcantidad*0.9144;
					break;
			}
			switch (varuni2) {
				case "kms":
					varcantidad = varcantidad/1000;
					varcantidad1 = 'kil&oacute;metros';
					break;
				case "hms":
					varcantidad = varcantidad/100;
					varcantidad1 = 'hect&oacute;metros';
					break;
				case "decams":
					varcantidad = varcantidad/100;
					varcantidad1 = 'dec&aacute;metros';
					break;
				case "metros":
					varcantidad = varcantidad;
					varcantidad1 = 'metros';
					break;
				case "dms":
					varcantidad = varcantidad*10;
					varcantidad1 = 'dec&iacute;metros';
					break;
				case "cms":
					varcantidad = varcantidad*100;
					varcantidad1 = 'cent&iacute;metros';
					break;
				case "mms":
					varcantidad = varcantidad*1000;
					varcantidad1 = 'mil&iacute;metros';
					break;
				case "micms":
					varcantidad = varcantidad*1000000;
					varcantidad1 = 'micr&oacute;metros (micras)';
					break;
				case "nanoms":
					varcantidad = varcantidad*1000000000;
					varcantidad1 = 'nan&oacute;metros';
					break;
				case "millt":
					varcantidad = varcantidad/1609.34;
					varcantidad1 = 'millas terrestres';
					break;
				case "millm":
					varcantidad = varcantidad/1852;
					varcantidad1 = 'millas marinas';
					break;
				case "pies":
					varcantidad = varcantidad/0.3048;
					varcantidad1 = 'pies';
					break;
				case "pulg":
					varcantidad = varcantidad/0.0254;
					varcantidad1 = 'pulgadas';
					break;
				case "yarda":
					varcantidad = varcantidad/0.9144;
					varcantidad1 = 'yardas';
					break;
			}
			document.forms[0].resultado.value = varcantidad;
			$("#resultado1").html(varcantidad1);
		}
	}
}

function comprobar(cantidad) {
var k = 0;
var todo = cantidad;
var numeros = "0123456789.";
  for (i = 0;  i < cantidad.length;  i++) {
    if (cantidad.charAt(i) == ".") {
    k++;
    }
  }
  if (k > 1) {
  return true;
  }
  for (i = 0;  i < todo.length;  i++) {
    for (j = 0;  j < numeros.length;  j++) {
      if (todo.charAt(i) == numeros.charAt(j)) {
      break;
      }
    }
    if (j == numeros.length) {
    return true;
    }
  }
return false;
}

function cambiocoma(num) {
  num2 = "";
  for (i = 0;  i < num.length;  i++) {
    if (num.charAt(i) == ",") {
      num2 = num2+".";
    }
    else {
      if (num.charAt(i) == " ") {
        num2 = num2;
      }
      else {
        num2 = num2+num.charAt(i);
      }
    }
  }
  return num2;
}

function borrar() {
	document.forms[0].cantidad.value = "";
	document.forms[0].uni1.value = "metros";
	document.forms[0].uni2.value = "metros";
	document.forms[0].resultado.value = "";
	$("#resultado1").html("");
}