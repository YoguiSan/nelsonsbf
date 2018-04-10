var Panels = {
	listen: function(){
		$.each(Panels.listeners, function(key, value){ Panels.listeners[key]() });
	},
	listeners: {
		showInfo: function(){
			$(document).on("click", ".job-info", function(){
				$(this).find(".job-details").fadeToggle();
			});
		}
	},
	init: function(){
		console.log("Painéis inicializados");
		Panels.listen();
	}
}
$(document).ready(function(){
	Panels.init();
});