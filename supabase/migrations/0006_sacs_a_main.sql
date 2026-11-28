-- Nouvelle catégorie femme : sacs à main (taille unique « TU » pour les déclinaisons)
insert into public.categories (slug, name, gender, position) values ('sacs-a-main', 'Sacs à main', 'femme', 9)
on conflict (gender, slug) do nothing;
