# Script to apply compact formal design to all application pages
$files = @(
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\pharmaceutical\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\power-industry\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\pulp-paper-wood-products\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\steel-metal-refining\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\water-wastewater-treatment\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\other\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\chemical-petrochemical\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\food-processing-meat-packing-poultry\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\general-industrial\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\grain-processing\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\mining\page.tsx",
    "c:\Users\Ian\OneDrive\Desktop\pitbull\pitbull\pitbull-next\app\applications\metal-finishing-plating\page.tsx"
)

foreach ($file in $files) {
    if (Test-Path $file) {
        $content = Get-Content $file -Raw
        
        # Hero sections
        $content = $content -replace 'py-24', 'py-10'
        $content = $content -replace 'py-20', 'py-10'  
        $content = $content -replace 'py-16">', 'py-10 border-b border-gray-200">'
        $content = $content -replace 'from-gray-900 to-gray-800 text-white py-10', 'from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d]'
        $content = $content -replace 'bg-gradient-to-br from-gray-900 to-gray-800 text-white py-10', 'bg-gradient-to-r from-gray-900 to-gray-800 text-white py-10 border-b-4 border-[#dd191d]'
        
        # Container padding
        $content = $content -replace 'mx-auto px-4', 'mx-auto px-6'
        
        # Headings
        $content = $content -replace 'text-4xl md:text-5xl font-bold mb-6', 'text-3xl font-bold mb-2 uppercase tracking-wide'
        $content = $content -replace 'text-4xl font-bold mb-4', 'text-3xl font-bold mb-2 uppercase tracking-wide'
        $content = $content -replace 'text-5xl font-bold mb-6', 'text-3xl font-bold mb-2 uppercase tracking-wide'
        $content = $content -replace 'text-3xl font-bold mb-8', 'text-2xl font-bold mb-6 uppercase'
        $content = $content -replace 'text-xl text-gray-300 leading-relaxed', 'text-base text-gray-200'
        $content = $content -replace 'text-xl text-gray-200', 'text-base text-gray-200'
        $content = $content -replace 'text-xl text-gray-300', 'text-base text-gray-200'
        
        # Text sizes
        $content = $content -replace 'text-lg leading-relaxed mb-6', 'text-sm leading-relaxed mb-4'
        $content = $content -replace 'text-lg leading-relaxed', 'text-sm leading-relaxed'
        $content = $content -replace 'prose prose-lg', 'prose'
        
        # Spacing
        $content = $content -replace 'mb-16', 'mb-10'
        $content = $content -replace 'mb-12', 'mb-8'
        $content = $content -replace 'gap-8', 'gap-6'
        $content = $content -replace 'gap-6', 'gap-4'
        $content = $content -replace 'gap-4">', 'gap-3">'
        
        # Icons
        $content = $content -replace 'w-5 h-5', 'w-4 h-4'
        $content = $content -replace 'w-6 h-6', 'w-4 h-4'
        
        # Backgrounds
        $content = $content -replace 'bg-gray-50">', 'bg-gray-50 border-b border-gray-200">'
        
        $content | Set-Content $file -NoNewline
        Write-Host "Updated: $file"
    }
}

Write-Host "All application pages updated with compact formal design!"
