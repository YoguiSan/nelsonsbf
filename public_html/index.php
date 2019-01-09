<?php
if(!isset($_GET["no-redirect"]) || $_GET["no-redirect"] !== "true"){
	header("Location: /react/public");
}
require $_SERVER['DOCUMENT_ROOT']."/resources/html/init.html"; 
?>
<meta name="viewport" content="width=device-width">
<html>
<head>
	<title>Nelson Salles | Desenvolvedor full stack, músico e airsofter</title>
</head>
<body>
	<header>
		<?php include $_SERVER['DOCUMENT_ROOT']."/resources/html/top-menu.html"; ?>
	</header>
	<main>
		<section>
			<div id="disclaimer-container">
				<span class="disclaimer">
					Este site é feito utilizando CSS3, HTML5 e Javascript. Nenhuma framework ou biblioteca além de JQuery foi utilizada
				</span>
			</div>
		</section>
	</main>
</body>
</html>
