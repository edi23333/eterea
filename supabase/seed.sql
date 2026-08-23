-- Example jewelry products for Luna Jewelry.
-- Safe to run more than once: it only inserts when the table is empty.

insert into public.products (name, description, price, image_url, category, stock)
select *
from (
  values
    (
      'Silver Heart Necklace',
      'A delicate sterling silver chain with a small heart pendant. Light enough for every day, special enough to gift.',
      35.00,
      'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80',
      'Necklaces',
      18
    ),
    (
      'Gold Star Necklace',
      'A fine gold-plated necklace finished with a tiny star. Made to catch the light without overwhelming an outfit.',
      45.00,
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80',
      'Necklaces',
      14
    ),
    (
      'Pearl Earrings',
      'Classic freshwater pearl studs with a soft glow. An easy pair for work, dinner, or a wedding guest look.',
      25.00,
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=80',
      'Earrings',
      22
    ),
    (
      'Butterfly Earrings',
      'Sculpted butterfly studs in polished silver. Small, playful, and easy to wear from morning to evening.',
      20.00,
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=1200&q=80',
      'Earrings',
      20
    ),
    (
      'Silver Ring',
      'A minimal silver band with a quiet brushed finish. Designed to stack or stand on its own.',
      30.00,
      'https://images.unsplash.com/photo-1605100804763-247f83b2bd46?auto=format&fit=crop&w=1200&q=80',
      'Rings',
      16
    ),
    (
      'Moon Bracelet',
      'A slender bracelet with a crescent moon charm. Inspired by late evenings and the name of the studio.',
      40.00,
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80',
      'Bracelets',
      12
    )
) as seed(name, description, price, image_url, category, stock)
where not exists (select 1 from public.products limit 1);
