# Spotisite
This personal portfolio was made using React.

#### Remember: Inspiration is okay, plagarism isn't. Don't steal my code and designs just to call it your own. That's not cool.

The primary Topic component loads each section (project/experience), where there are Cards (upon click, they open up the corresponding Modal).
Each Card features the object's title, tagline, image, and tags. Each Modal (loaded using SweetAlert2) includes the title, tagline, section, start/end dates, relevant links, summarized description, and tags (categories).
Everything is loaded dynamically from a JSON resource file into React components.

### JSON guide
```
{
    "name": "Project Name",
    "tagline": "Short description",
    "section": "project",
    "start": "Month Day, Year",
    "end": "Month Day, Year",
    "links": {
        "view": "https://yuxiqin.ca",
        "key": "https://yuxiqin.ca"
    },
    "tags": ["design", "python", "webdev", "hardware", "leadership", "cad"],
    "image": "banner.png",
    "description": {
        "markdown": "#Lorem Ipsum text in markdown form",
        "video": "id",
        "image": "example.png",
        "3d-embed": "https://sketchfab.com/models/xxx",
        "pdf-embed": "https://files.yuxiqin.ca/file.pdf"
        }
    }
}
```

###### name
Keep this under 40 characters. (Aesthetic purposes)

###### tagline
Keep this one under 50 characters. (Aesthetic purposes)

###### start / end
This is a required date format - it's not case-sensitive, but the JSON looks neater with proper capitalization, no? Yes the comma is necessary. _Ex. January 1, 2000_

The duration of the project/experience is automatically calculated, and creates a condensed version in the Modal itself. _Ex. Jan 2000 - Dec 2000_

Duration: Automatically reduces it to # of years if 0 months. If entered 'present', it will auto-populate the text with "Present" and dynamically update the duration of the experience/project according to start date. _Ex. Jan 2022 - Present • 1 yr_ 

###### section
This is case-sensitive at the moment. This has to be an actual section being loaded using a Topic component, so it can't just be `<section id="xyz"/>`. 

###### links
Keep the keys under 10 characters.
To use a primary button (essentially just uses the primary colour), set the key as 'view' along with the corresponding link.
It is recommended to only have one primary button, otherwise it just looks obnoxious and confusing design-wise.
Any key other than 'view' will result in a generic button style.

This is generally reserved for the Most Important Link, for example (descending level of Importance): website/prototype link, video demonstration, Github, and everything else.
For each project, try to have 2 - 4 (max) links; 1 demonstration (site or video), 1 Github, and 1 miscellaneous (Figma, etc.).

###### description
Everything is loaded in the order displayed in the JSON.

Each additional object has its own padding, so think of it as its own `<br>`.

For the video, use the Youtube Video ID, it's pretty self-explanatory.
For the image, poke around in `Description.tsx` to modify the actual relative path.
I prefer to just enter the file name to make things simpler.

You can see more markdown details [here](https://commonmark.org/help/)

## Everything Else
What, do you want me to hold your hand too? Look through the code yourself - it's seriously so simple. Just do it, don't let your dreams be dreams.

Remember - copying is bad, and stealing ideas isn't good. You'll only be cheating yourself.