var Menu = {
	listen: function(){
		$.each(Menu.listeners, function(key, value){Menu.listeners[key]()});
	},

	listeners:{
		mobileMenu: function(){
			$(document).on("click", "#mobile-menu", function(){
				$("header").find(".top-menu").fadeToggle();
			});
		}
	},

	init: function(){
		Menu.listen();
	}
}
$(document).ready(function(){
	Menu.init();
});