# Orlando Coffee Guide

A phone-friendly guide to Orlando coffee shops and pop-ups. Open it in Safari and use Share > Add to Home Screen to get the app icon.

## Removing a post or blocking someone

1. Sign in at supabase.com and open the **orlando-coffee-guide** project.
2. Click **Table Editor** in the left sidebar.
3. To hide one rating or photo: open the **reviews** table, find the row, and tick **hidden** (or delete the row).
4. To block a person: open the **devices** table, find their name, and tick **banned**. Everything they posted disappears from the guide.
5. To delete a photo file: click **Storage** > **photos** and delete it.

Limits built in: each phone can make 40 changes an hour, at most 50 new people can join a day, and photos are capped at 3 MB (images only).

`setup.sql` is the database setup, kept for reference.
