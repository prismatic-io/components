## Changelog

### 2026-12-07

Fixed empty recipient inputs on the **Send Email** action:
- Fixed **To Address** being required when the recipients were given only in **Dynamic To Address** or the Cc and Bcc inputs; an email with no recipient in any of them now fails before connecting, with an error naming the recipient inputs
- Fixed the step failing with a TypeError when **Cc Address** or **Bcc Address** was left empty

### 2026-11-19

Updated dependencies and refactored internal code:
- tsdown 0.23.7

### 2026-11-11

Refactored internal code

### 2026-11-10

Published the component as an npm package, so code-native integrations can install it and call its actions, triggers and data sources from code with TypeScript types

### 2026-04-30

Improved TLS handling on SMTP connections:

- Fixed the **Use TLS** connection field so it is now honored; port 465 (implicit TLS) now connects correctly
- Inferred TLS mode from the port: 465 uses implicit TLS, and 587/2525 enforce STARTTLS when **Use TLS** is enabled, preventing downgrade attacks from the previous opportunistic STARTTLS behavior

Updated spectral version

### 2026-04-07

Various modernizations and documentation updates
