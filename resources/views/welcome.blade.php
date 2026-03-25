<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Office Login</title>

    @viteReactRefresh
    @vite('resources/js/app.tsx')
</head>
<body class="bg-midnight min-h-screen flex items-center justify-center">
    <div id="app" class="w-full max-w-md mx-auto p-6"></div>
</body>
</html>
