-- Starter content (from the original JSON files). Safe to re-run.


insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('fourth-wing','Fourth Wing','Rebecca Yarros','The Empyrean #1',array['Fantasy','Romantasy']::text[],array['Enemies to Lovers','Military Academy','Dragons','Slow Burn','High Stakes']::text[],4,null,'Dragons, danger and a slow-burn that soars.','PLACEHOLDER REVIEW: replace with the authors'' own words.

A high-stakes, addictive fantasy with dragons, danger and a romance that will have you screaming. Heart, heat and a heroine you can''t help but root for.','Violet Sorrengail expected a quiet life among books as a scribe. Instead she is ordered into a brutal war college that trains dragon riders, where most cadets don''t make it to graduation and the most dangerous person there may be the one she can''t stop looking at.','Steamy, detailed and frequent.','2026-12-01',true,'published')
on conflict (slug) do nothing;

insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('a-court-of-thorns-and-roses','A Court of Thorns and Roses','Sarah J. Maas','ACOTAR #1',array['Fantasy','Romantasy']::text[],array['Fae','Beauty and the Beast','Forced Proximity','Morally Grey Hero']::text[],5,null,'The series that ruined our standards (in the best way).','PLACEHOLDER REVIEW: replace with the authors'' own words.

The gateway book for so many of us. It starts slow and then never lets go.','A huntress kills a wolf in the woods and pays the price: she is taken across the wall into the faerie lands, where a curse, a masked High Lord and a court full of secrets are waiting.','Gets very spicy as the series goes on.','2026-11-24',true,'published')
on conflict (slug) do nothing;

insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('haunting-adeline','Haunting Adeline','H.D. Carlton','Cat and Mouse #1',array['Dark Romance','Thriller']::text[],array['Stalker','Dark Romance','Possessive Hero','Gothic']::text[],5,null,'Twisted, intense and absolutely addictive.','PLACEHOLDER REVIEW: replace with the authors'' own words.

Not for everyone, and it knows it. Read the content warnings first.','Adeline moves into her family''s crumbling manor and starts noticing she is being watched, by someone who has no intention of staying in the shadows.','Very explicit. Check content warnings.','2026-11-17',true,'published')
on conflict (slug) do nothing;

insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('from-blood-and-ash','From Blood and Ash','Jennifer L. Armentrout','Blood and Ash #1',array['Fantasy','Romantasy']::text[],array['Forbidden Love','Bodyguard','Slow Burn','Secret Identity']::text[],3.5,null,'Forbidden, fiery and full of twists.','PLACEHOLDER REVIEW: replace with the authors'' own words.','Chosen from birth and kept veiled and untouched, Poppy is guarded day and night. Then a new guard arrives who makes her question everything she has been told about her world.',null,'2026-11-10',false,'published')
on conflict (slug) do nothing;

insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('the-serpent-and-the-wings-of-night','The Serpent and the Wings of Night','Carissa Broadbent','Crowns of Nyaxia #1',array['Fantasy','Romantasy']::text[],array['Vampires','Enemies to Lovers','Deadly Tournament','Found Family']::text[],4,null,'Vampires, a deadly tournament and a rival you shouldn''t trust.','PLACEHOLDER REVIEW: replace with the authors'' own words.','A human raised by a vampire king enters a brutal tournament held by the goddess of death, and her only hope of surviving is an alliance with a ruthless rival.',null,'2026-11-03',false,'published')
on conflict (slug) do nothing;

insert into public.reviews (slug,title,author,series,genres,tropes,spice,cover_image,teaser,review,summary,spice_note,published_at,featured,status)
values ('icebreaker','Icebreaker','Hannah Grace','Maple Hills #1',array['Contemporary','Sports Romance']::text[],array['Forced Proximity','Sports Romance','College','Grumpy Sunshine']::text[],4,null,'Hockey boys, figure skaters and shared ice time.','PLACEHOLDER REVIEW: replace with the authors'' own words.','A figure skater chasing a spot on the national team is forced to share her rink with the university hockey team and its infuriating captain.',null,'2026-10-27',false,'published')
on conflict (slug) do nothing;

insert into public.own_books (slug,title,tagline,description,tropes,spice,cover_image,buy_links,release_date,sort_order,status)
values ('veil-of-ashes','Veil of Ashes','A forbidden bond, a ruthless prince and a kingdom on the brink of war.','PLACEHOLDER: replace with the full blurb from the authors.',array['Dark Romance','Fae','Enemies to Lovers']::text[],4,null,'[{"label": "Amazon", "url": "https://www.amazon.com/"}]'::jsonb,null,0,'published')
on conflict (slug) do nothing;

insert into public.own_books (slug,title,tagline,description,tropes,spice,cover_image,buy_links,release_date,sort_order,status)
values ('sinners-claim','Sinner''s Claim','He was never supposed to want her... but now he won''t let her go.','PLACEHOLDER: replace with the full blurb from the authors.',array['Contemporary','Possessive Hero','Age Gap']::text[],5,null,'[{"label": "Amazon", "url": "https://www.amazon.com/"}]'::jsonb,null,1,'published')
on conflict (slug) do nothing;

update public.site_settings set name='Smut Hunters', tagline='Book Reviews · Spicy Reads · Romance Obsession', intro='Two romance addicts on the hunt for the hottest, darkest and most addictive reads.', email='hello@example.com',
  instagram='https://instagram.com/', tiktok='https://tiktok.com/', goodreads='https://goodreads.com/', about='PLACEHOLDER: This is where the authors introduce themselves: who they are, how Smut Hunters started, and what they look for in a great read.

We review romance, romantasy and dark romance with honest opinions, a spice rating for every book, and a full breakdown of the tropes so you know exactly what you''re getting into.

When we''re not reading, we''re writing our own stories, full of the tropes we love most.'
where id = 1;

insert into public.authors (name, role, bio, favourite_tropes, current_read, sort_order)
select * from (values
  ('Author One', 'Co-founder · Dark romance devotee', 'PLACEHOLDER: a short bio in her own words: how she got into romance, what she looks for in a book, and the one that started it all.', array['Enemies to Lovers','Morally Grey Hero','Slow Burn']::text[], 'Fourth Wing', 0),
  ('Author Two', 'Co-founder · Romantasy obsessive', 'PLACEHOLDER: a short bio in her own words: her favourite worlds, her comfort reads, and the trope she will never get tired of.', array['Fae','Forced Proximity','Found Family']::text[], 'A Court of Thorns and Roses', 1)
) as v(name, role, bio, favourite_tropes, current_read, sort_order)
where not exists (select 1 from public.authors);

-- ---------------------------------------------------------------------------
-- Client content (Dec 2026): replaces the placeholders above.
-- Placeholder reviews stay as drafts in the dashboard; nothing is deleted.
-- ---------------------------------------------------------------------------
update public.reviews set status = 'draft', featured = false
where slug not in ('fourth-wing', 'kingdom-of-lies', 'one-dark-window');

insert into public.reviews (slug, title, author, series, genres, tropes, spice, cover_image, teaser, summary, review, read_if, published_at, featured, status) values
('fourth-wing', 'Fourth Wing', 'Rebecca Yarros', 'The Empyrean #1', array['Fantasy','Romantasy'], array['Enemies to Lovers','Forbidden Romance','Slow Burn','Dragons'], 4, '/covers/fourth-wing.webp',
 $t$Dragons, deadly trials and a brooding man who is practically a walking red flag.$t$, '',
 $t$Dragons, deadly trials and a brooding man who is practically a walking red flag. What's not to love? Fourth Wing delivers an addictive combination of enemies-to-lovers tension, sarcastic banter and enough sexual chemistry to make dragon fire seem redundant. The spice takes its time arriving, but when it does, it certainly makes up for the wait. There's plenty of actual plot between the bedroom antics, making this an excellent gateway drug into the world of romantasy. Xaden Riorson is single-handedly responsible for raising unrealistic expectations of men everywhere.$t$,
 $t$Enemies to lovers, forbidden romance, slow burns and emotionally unavailable men with excellent physiques.$t$, '2026-12-18', true, 'published'),
('kingdom-of-lies', 'Kingdom of Lies series', 'Stacia Stark', '4 books', array['Fantasy','Romantasy'], array['Possessive Hero','Forced Proximity','Powerful Heroine','Morally Grey Hero'], 4, '/covers/kingdom-of-lies.webp',
 $t$Four books of magical chaos, political betrayal, forbidden power and a possessive male lead who makes personal space seem entirely optional.$t$, '',
 $t$Four books of magical chaos, political betrayal, forbidden power and a possessive male lead who makes personal space seem entirely optional. The series builds its sexual tension beautifully, rewarding patient readers with increasingly steamy encounters without sacrificing the storyline. Lorian ticks practically every box on the morally grey boyfriend checklist, and the chemistry between him and Prisca is deliciously addictive. There's enough spice to keep the smut hunters satisfied and enough fantasy to maintain the illusion that you're reading for intellectual stimulation.$t$,
 $t$Possessive men, forced proximity, powerful heroines and questionable relationship standards.$t$, '2026-12-17', true, 'published'),
('one-dark-window', 'One Dark Window', 'Rachel Gillig', 'The Shepherd King #1', array['Fantasy','Gothic'], array['Gothic Romance','Dark Fairy Tale','Slow Burn','Mysterious Hero'], 2, '/covers/one-dark-window.webp',
 $t$If you're coming purely for the smut, you may leave slightly underfed.$t$, '',
 $t$If you're coming purely for the smut, you may leave slightly underfed. However, if gothic atmospheres, sinister magic, forbidden attraction and beautifully written sexual tension are your thing, One Dark Window is an absolute treat. The romance is more sensual than scandalous, with the occasional intimate moment rather than an all-out assault on your innocence. Rachel Gillig proves that a book doesn't need constant bedroom activity to be utterly captivating. Come for the mysterious man, stay for the wonderfully twisted world.$t$,
 $t$Gothic romance, dark fairy tales, mysterious men and a slow burn that requires considerable patience.$t$, '2026-12-16', true, 'published')
on conflict (slug) do update set title = excluded.title, author = excluded.author, series = excluded.series, genres = excluded.genres,
  tropes = excluded.tropes, spice = excluded.spice, spice_note = null, cover_image = excluded.cover_image, teaser = excluded.teaser,
  summary = excluded.summary, review = excluded.review, read_if = excluded.read_if, published_at = excluded.published_at,
  featured = excluded.featured, status = excluded.status;

delete from public.authors where name in ('Author One', 'Author Two');
insert into public.authors (name, role, bio, photo, favourite_tropes, sort_order, visible)
select * from (values
  ('Lu Gode', 'Co-founder', $t$A connoisseur of fictional red flags who firmly believes every good plot deserves a little less clothing.$t$, '/authors/lu-gode.webp', '{}'::text[], 0, true),
  ('Lindy Conrad', 'Co-founder', $t$An otherwise functioning adult with an unhealthy investment in fictional relationships.$t$, '/authors/lindy-conrad.webp', '{}'::text[], 1, true)
) as v(name, role, bio, photo, favourite_tropes, sort_order, visible)
where not exists (select 1 from public.authors a where a.name = v.name);

update public.site_settings set
  about_heading = $t$Two best friends. Questionable reading habits. One very ambitious novel.$t$,
  about = $t$Meet Lindy and Lu, the unapologetic minds behind Smut Hunters. Best friends since high school, their friendship was forged on the volleyball court and cemented by a mutual appreciation for fictional men with questionable morals, supernatural abilities and an alarming number of abs.

What started as an innocent love of reading quickly spiralled into an obsession with fantasy worlds, morally grey characters and books they probably shouldn't be reading in public.

After years of devouring other people's stories, they've decided to write their very own debut novel. Armed with overactive imaginations, wildly inappropriate conversations and absolutely no intention of toning things down, they're on a mission to create the kind of book that makes you miss your bedtime, neglect your responsibilities and seriously reconsider your standards for real-life men.$t$,
  about_image = '/images/about-us.webp'
where id = 1;

delete from public.own_books where slug in ('veil-of-ashes', 'sinners-claim');
insert into public.own_books (slug, title, tagline, description, tropes, spice, cover_image, buy_links, sort_order, status)
values ('our-debut-novel', 'Our Debut Novel', 'Coming soon',
  $t$Our debut novel is currently in the making. Expect fantasy, questionable decisions and enough spice to make your Kindle blush.$t$,
  '{}', 0, '/covers/coming-soon.webp', '[]'::jsonb, 0, 'published')
on conflict (slug) do nothing;
