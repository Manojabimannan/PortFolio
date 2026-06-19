(function initCodeRain() {
  const canvas = document.getElementById('code-rain');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const snippets = [
    '@RestController', '@Service', '@Autowired', 'Spring Boot', 'Spring Cloud',
    'microservices', 'Angular', 'TypeScript', 'RxJS', 'JWT', 'RBAC',
    'Docker', 'AWS', 'Kafka', 'RabbitMQ', 'REST API', 'MySQL', 'MongoDB',
    'CI/CD', 'Jenkins', 'Kubernetes', 'Eureka', 'WebClient',
    'public class', 'implements', 'extends', 'interface',
    'SELECT *', 'git push', 'mvn clean install', 'npm run build',
    'tenant_id', 'ResponseEntity', 'Mono<T>', 'Observable',
    'Java 21', 'Spring Security', 'OAuth2', 'PostgreSQL',
    'Map<String,Object>', ' CompletableFuture', 'WebSocket'
  ];

  let columns = [];
  let fontSize = 14;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = Math.max(11, Math.floor(window.innerWidth / 100));
    const colCount = Math.floor(canvas.width / (fontSize * 1.4));
    columns = Array.from({ length: colCount }, () => ({
      y: Math.random() * canvas.height,
      speed: Math.random() * 0.5 + 0.15,
      snippet: snippets[Math.floor(Math.random() * snippets.length)],
      brightness: Math.random()
    }));
  }

  function draw() {
    ctx.fillStyle = 'rgba(3, 8, 16, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = `${fontSize}px JetBrains Mono, Consolas, monospace`;

    columns.forEach((col, i) => {
      const x = i * fontSize * 1.4;
      const isGold = col.brightness > 0.85;
      const hue = isGold ? '45, 100%, 65%' : col.brightness > 0.5 ? '190, 100%, 65%' : '260, 80%, 70%';
      const alpha = 0.15 + col.brightness * 0.45;

      ctx.fillStyle = `hsla(${hue}, ${alpha})`;
      ctx.shadowBlur = isGold ? 8 : 0;
      ctx.shadowColor = isGold ? 'rgba(255, 215, 0, 0.5)' : 'transparent';
      ctx.fillText(col.snippet, x, col.y);
      ctx.shadowBlur = 0;

      col.y += col.speed * fontSize * 0.12;
      if (col.y > canvas.height + 40) {
        col.y = -10;
        col.snippet = snippets[Math.floor(Math.random() * snippets.length)];
        col.speed = Math.random() * 0.5 + 0.15;
        col.brightness = Math.random();
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();
