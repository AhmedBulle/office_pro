<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    
    <title inertia>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=inter:400,500,600,700&display=swap" rel="stylesheet" />

    <!-- Loading Screen Styles -->
    <style>
        #app-loader {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: opacity 0.5s ease-out, visibility 0.5s ease-out;
        }
        
        #app-loader.fade-out {
            opacity: 0;
            visibility: hidden;
        }
        
        .loader-container {
            text-align: center;
        }
        
        .loader-logo-wrapper {
            position: relative;
            margin: 0 auto 2rem;
            width: 96px;
            height: 96px;
        }
        
        .loader-logo {
            width: 96px;
            height: 96px;
            border-radius: 1rem;
            background: linear-gradient(to bottom right, #3b82f6, #2563eb);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        .loader-spinner {
            position: absolute;
            top: -8px;
            left: -8px;
            width: 112px;
            height: 112px;
            border: 4px solid rgba(59, 130, 246, 0.3);
            border-top-color: #3b82f6;
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }
        
        .loader-icon {
            width: 48px;
            height: 48px;
            stroke: white;
            stroke-width: 2;
            stroke-linecap: round;
            stroke-linejoin: round;
            fill: none;
        }
        
        .loader-title {
            font-size: 1.5rem;
            font-weight: 700;
            color: #1f2937;
            margin-bottom: 0.5rem;
            font-family: 'Inter', sans-serif;
        }
        
        .loader-text {
            color: #6b7280;
            font-size: 0.875rem;
            font-family: 'Inter', sans-serif;
        }
        
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
            0%, 100% { 
                opacity: 1;
                transform: scale(1);
            }
            50% { 
                opacity: 0.8;
                transform: scale(0.95);
            }
        }
    </style>

    <!-- Scripts -->
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx'])
    @inertiaHead
</head>
<body class="font-sans antialiased">
    <!-- Loading Screen -->
    <div id="app-loader">
        <div class="loader-container">
            <div class="loader-logo-wrapper">
                <div class="loader-logo">
                    <!-- Zap Icon (same as your nav) -->
                    <svg class="loader-icon" viewBox="0 0 24 24">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                    </svg>
                </div>
                <div class="loader-spinner"></div>
            </div>
            <h2 class="loader-title">Loading...</h2>
            <p class="loader-text">Please wait while we set things up</p>
        </div>
    </div>

    @inertia

    <!-- Hide Loader Script -->
    <script>
        // Hide loader when Inertia page is loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Wait for Inertia to finish loading
            const hideLoader = () => {
                const loader = document.getElementById('app-loader');
                if (loader) {
                    // Add fade-out class
                    loader.classList.add('fade-out');
                    
                    // Remove from DOM after animation
                    setTimeout(() => {
                        loader.remove();
                    }, 500);
                }
            };

            // Check if Inertia is available
            if (window.Inertia) {
                // Hide loader after first successful page load
                window.Inertia.on('finish', hideLoader);
            } else {
                // Fallback: hide after window load
                window.addEventListener('load', () => {
                    setTimeout(hideLoader, 300);
                });
            }
        });
    </script>
</body>
</html>