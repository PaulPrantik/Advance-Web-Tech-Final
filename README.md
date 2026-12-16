Advance Web Tech Final

React Lab Series: a Student Dashboard built progressively across three labs.

Structure

| Folder | Lab | Topics |
|---|---|---|
| `React Lab Task/Lab Task 1` | Lab 1 | Components, props, PropTypes, CSS variables |
| `React Lab Task/Lab Task 2` | Lab 2 | useState, useEffect, search, sort, favorites |
| `React Lab Task/Lab Task 3` | Lab 3 | Context API, dark mode, form validation, localStorage |

`Lab Task 3` is the complete final application.

Run a lab


Open the link shown in the terminal (usually http://localhost:5173).

Final features

- Reusable components: StudentCard, CourseTag, StatBadge, DashboardHeader
- Simulated API fetch with loading spinner
- Live search by name or major, sorting by name or GPA
- Favorites with a live count in the header
- Dynamic browser tab title
- Light/Dark theme (ThemeContext)
- Global state (StudentContext)
- Add Student form with inline validation and success notification
- Remove student
- localStorage persistence

Tech

React, Vite, PropTypes, plain CSS with custom properties.