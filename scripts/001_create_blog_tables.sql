-- Create blog_posts table
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL,
  image_url TEXT,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create comments table
CREATE TABLE IF NOT EXISTS comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  content TEXT NOT NULL,
  approved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);
CREATE INDEX IF NOT EXISTS idx_comments_approved ON comments(approved);

-- Insert sample blog posts
INSERT INTO blog_posts (title, slug, excerpt, content, image_url, published) VALUES
(
  'La importancia de la salud mental en tiempos modernos',
  'importancia-salud-mental',
  'Descubre por qué cuidar tu salud mental es fundamental en el mundo actual y cómo podemos ayudarte.',
  'En la sociedad actual, donde el ritmo de vida es cada vez más acelerado, cuidar nuestra salud mental se ha vuelto fundamental. La ansiedad, el estrés y otros desafíos emocionales son cada vez más comunes, pero la buena noticia es que existen profesionales capacitados para ayudarte.

Como psicóloga especializada en derivaciones, mi objetivo es conectarte con el profesional más adecuado para tus necesidades específicas. Cada persona es única, y por eso es importante encontrar el terapeuta que mejor se adapte a tu situación particular.

La terapia psicológica no es solo para momentos de crisis. Es una herramienta valiosa para el crecimiento personal, el autoconocimiento y el desarrollo de habilidades emocionales que nos permiten vivir una vida más plena y satisfactoria.',
  '/placeholder.svg?height=600&width=1200',
  true
),
(
  'Cómo elegir al psicólogo adecuado para ti',
  'elegir-psicologo-adecuado',
  'Guía práctica para encontrar el profesional de la salud mental que mejor se adapte a tus necesidades.',
  'Elegir un psicólogo es una decisión importante que puede marcar la diferencia en tu proceso terapéutico. Aquí te comparto algunos aspectos clave a considerar:

**Especialización**: Cada psicólogo tiene áreas de especialización. Algunos se enfocan en ansiedad, otros en terapia de pareja, trauma, o terapia infantil. Es importante que el profesional tenga experiencia en el área que necesitas.

**Enfoque terapéutico**: Existen diferentes corrientes psicológicas (cognitivo-conductual, psicoanalítica, humanista, etc.). Cada una tiene sus propias técnicas y filosofía. Investiga cuál resuena más contigo.

**Conexión personal**: La relación terapéutica es fundamental. Debes sentirte cómodo y en confianza con tu psicólogo. Si después de algunas sesiones no sientes esa conexión, está bien buscar otro profesional.

Como especialista en derivaciones, mi rol es ayudarte a encontrar ese profesional ideal para ti, considerando todos estos factores y tus necesidades específicas.',
  '/placeholder.svg?height=600&width=1200',
  true
),
(
  'Señales de que podrías beneficiarte de terapia',
  'senales-beneficio-terapia',
  'Reconocer cuándo es el momento de buscar ayuda profesional es el primer paso hacia el bienestar.',
  'A veces no es fácil reconocer cuándo necesitamos ayuda profesional. Aquí te comparto algunas señales que indican que podrías beneficiarte de terapia psicológica:

**Cambios en el estado de ánimo**: Si experimentas tristeza persistente, irritabilidad constante o cambios bruscos de humor que afectan tu vida diaria.

**Dificultades en las relaciones**: Problemas recurrentes con tu pareja, familia o amigos que no logras resolver por tu cuenta.

**Ansiedad o estrés excesivo**: Preocupaciones constantes, ataques de pánico, o estrés que interfiere con tu funcionamiento normal.

**Cambios en hábitos**: Alteraciones significativas en el sueño, apetito o energía que persisten en el tiempo.

**Eventos traumáticos**: Haber vivido situaciones difíciles como pérdidas, accidentes o cambios importantes en tu vida.

**Sensación de estancamiento**: Sentir que no avanzas en tu vida personal o profesional, o que repites patrones que te hacen daño.

Buscar ayuda no es señal de debilidad, sino de fortaleza y autocuidado. Si te identificas con alguna de estas señales, estoy aquí para ayudarte a encontrar el profesional adecuado.',
  '/placeholder.svg?height=600&width=1200',
  true
);
