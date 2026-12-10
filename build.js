// Script de build para optimizar el portafolio
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import util from 'util';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const execAsync = util.promisify(exec);

// Directorios
const srcDir = path.join(__dirname, 'css');
const distDir = path.join(__dirname, 'dist', 'css');
const jsDir = path.join(__dirname, 'js');
const jsDistDir = path.join(__dirname, 'dist', 'js');
const assetsDir = path.join(__dirname, 'assets');
const assetsDistDir = path.join(__dirname, 'dist', 'assets');

// Crear directorios de destino
if (!fs.existsSync(distDir)) fs.mkdirSync(distDir, { recursive: true });
if (!fs.existsSync(jsDistDir)) fs.mkdirSync(jsDistDir, { recursive: true });
if (!fs.existsSync(assetsDistDir)) fs.mkdirSync(assetsDistDir, { recursive: true });

async function optimizeCSS() {
  console.log('Optimizando CSS...');
  
  // Minificar CSS
  try {
    await execAsync('npx clean-css-cli -O1 css/styles.css dist/css/styles.min.css');
    console.log('✅ CSS minificado');
  } catch (error) {
    console.log('⚠️ No se pudo minificar CSS, copiando original');
    fs.copyFileSync(path.join(srcDir, 'styles.css'), path.join(distDir, 'styles.min.css'));
  }
}

async function optimizeJS() {
  console.log('Optimizando JavaScript...');
  
  // Minificar cada archivo JS
  const jsFiles = [
    'main.js',
    'config.js',
    'core/Component.js',
    'core/App.js',
    'services/ToastNotifier.js',
    'services/ClipboardService.js',
    'services/MailtoMailer.js',
    'components/Typewriter.js',
    'components/Marquee.js',
    'components/Navbar.js',
    'components/MobileMenu.js',
    'components/ScrollSpy.js',
    'components/ScrollReveal.js',
    'components/CounterAnimator.js',
    'components/BackToTop.js',
    'components/CopyButtons.js',
    'components/ContactForm.js',
    'components/FooterYear.js',
    'contact-form-handler.js'
  ];
  
  for (const file of jsFiles) {
    const srcPath = path.join(jsDir, file);
    const distPath = path.join(jsDistDir, file);
    
    if (fs.existsSync(srcPath)) {
      fs.mkdirSync(path.dirname(distPath), { recursive: true });
      try {
        await execAsync(`npx terser ${srcPath} -o ${distPath} -c -m`);
        console.log(`✅ ${file} minificado`);
      } catch (error) {
        console.log(`⚠️ No se pudo minificar ${file}, copiando original`);
        fs.copyFileSync(srcPath, distPath);
      }
    }
  }
}

async function optimizeImages() {
  console.log('Optimizando imágenes...');
  
  // Optimizar imágenes usando sharp
  const imageFormats = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
  
  async function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    
    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      
      if (stat.isDirectory()) {
        await processDirectory(filePath);
      } else {
        const ext = path.extname(file).toLowerCase();
        if (imageFormats.includes(ext)) {
          try {
            const outputPath = path.join(assetsDistDir, file);
            await execAsync(`npx sharp ${filePath} -o ${outputPath} --webp-quality=80`);
            console.log(`✅ ${file} optimizada`);
          } catch (error) {
            console.log(`⚠️ No se pudo optimizar ${file}, copiando original`);
            const outputPath = path.join(assetsDistDir, file);
            fs.copyFileSync(filePath, outputPath);
          }
        } else {
          // Copiar otros archivos sin modificar
          const outputPath = path.join(assetsDistDir, file);
          fs.copyFileSync(filePath, outputPath);
        }
      }
    }
  }
  
  await processDirectory(assetsDir);
}

async function copyHTML() {
  console.log('Copiando HTML...');
  
  const htmlPath = path.join(__dirname, 'index.html');
  const distHtmlPath = path.join(__dirname, 'dist', 'index.html');
  
  // Reemplazar referencias a CSS y JS minificados
  let htmlContent = fs.readFileSync(htmlPath, 'utf8');
  
  // Reemplazar CSS
  htmlContent = htmlContent.replace(
    /css\/styles\.css/g,
    'css/styles.min.css'
  );
  
  // Reemplazar JS
  htmlContent = htmlContent.replace(
    /js\/main\.js/g,
    'js/main.js'
  );
  
  // Reemplazar referencias a GitHub
  htmlContent = htmlContent.replace(
    /github\.com\/rminayacajia-hub\/FrontEndClientes/g,
    'github.com/rminayacajia-hub/FrontEndClientes'
  );
  
  // Agregar seguridad headers
  const securityMeta = `
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none';">
  <meta http-equiv="X-Content-Type-Options" content="nosniff">
  <meta http-equiv="X-Frame-Options" content="DENY">
  <meta http-equiv="X-XSS-Protection" content="1; mode=block">
  `;
  
  // Insertar meta tags de seguridad después del title
  htmlContent = htmlContent.replace(
    /<title>.*<\/title>/,
    '$&' + securityMeta
  );
  
  fs.writeFileSync(distHtmlPath, htmlContent);
  console.log('✅ HTML copiado con mejoras de seguridad');
}

async function copyStaticFiles() {
  console.log('Copiando archivos estáticos...');
  
  // Copiar robots.txt y sitemap.xml
  fs.copyFileSync(path.join(__dirname, 'robots.txt'), path.join(__dirname, 'dist', 'robots.txt'));
  fs.copyFileSync(path.join(__dirname, 'sitemap.xml'), path.join(__dirname, 'dist', 'sitemap.xml'));
  
  console.log('✅ Archivos estáticos copiados');
}

async function generateBuildReport() {
  console.log('Generando reporte de build...');
  
  const report = {
    buildDate: new Date().toISOString(),
    files: {
      css: {
        original: path.join(srcDir, 'styles.css'),
        minified: path.join(distDir, 'styles.min.css'),
        originalSize: fs.statSync(path.join(srcDir, 'styles.css')).size,
        minifiedSize: fs.statSync(path.join(distDir, 'styles.min.css')).size,
        savings: 0
      },
      js: [],
      images: []
    },
    totalSavings: 0
  };
  
  // Calcular savings de CSS
  report.files.css.savings = report.files.css.originalSize - report.files.css.minifiedSize;
  report.totalSavings += report.files.css.savings;
  
  // Contar archivos JS
  const jsFiles = fs.readdirSync(jsDistDir, { recursive: true });
  report.files.js.count = jsFiles.filter(f => f.endsWith('.js')).length;
  
  // Contar imágenes
  const imageFiles = fs.readdirSync(assetsDistDir, { recursive: true });
  report.files.images.count = imageFiles.filter(f => 
    ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(path.extname(f).toLowerCase())
  ).length;
  
  // Guardar reporte
  fs.writeFileSync(
    path.join(__dirname, 'dist', 'build-report.json'),
    JSON.stringify(report, null, 2)
  );
  
  console.log('✅ Reporte de build generado');
  console.log(`📊 Resumen:`);
  console.log(`   - CSS: ${(report.files.css.savings / 1024).toFixed(2)} KB ahorrados`);
  console.log(`   - Archivos JS: ${report.files.js.count}`);
  console.log(`   - Imágenes: ${report.files.images.count}`);
  console.log(`   - Total ahorrado: ${(report.totalSavings / 1024).toFixed(2)} KB`);
}

async function main() {
  try {
    console.log('🚀 Iniciando proceso de build...\n');
    
    await optimizeCSS();
    await optimizeJS();
    await optimizeImages();
    await copyHTML();
    await copyStaticFiles();
    await generateBuildReport();
    
    console.log('\n✅ Build completado exitosamente!');
    console.log('📁 Los archivos optimizados están en la carpeta "dist/"');
  } catch (error) {
    console.error('❌ Error durante el build:', error);
    process.exit(1);
  }
}

main();