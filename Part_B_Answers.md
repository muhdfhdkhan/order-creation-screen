# Assignment 1 – Part B: Where Should the Cafe Keep Its Data?

The links below are the official documentation pages used for each database.

## Q4. Know Your Databases

| Comparison | **AsyncStorage** (local)<br>[Expo docs](https://docs.expo.dev/versions/latest/sdk/async-storage/) | **SQLite** (local)<br>[Expo docs](https://docs.expo.dev/versions/latest/sdk/sqlite/) | **Supabase** (cloud)<br>[Expo guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native) | **Firebase Firestore** (cloud)<br>[Firestore docs](https://firebase.google.com/docs/firestore) |
|---|---|---|---|---|
| Storage structure | Key-value pairs (NoSQL) | Relational tables (SQL) | Relational tables (PostgreSQL) | Collections and documents (NoSQL) |
| Best data type | Small flexible values | Structured related records | Structured relational records | Flexible document records |
| Offline support | Works fully on device | Works fully on device | Needs local cache sync | Caches data, syncs later |
| Ideal use case | Preferences and session data | Local menu and cart | Shared orders and menu | Real-time shared app data |
| Scalability | One device only | One device, local | Managed cloud PostgreSQL | Managed cloud document database |

## Q5. Decide for the Cafe

| Cafe data | Database | Reason (based on a table row) |
|---|---|---|
| a) Menu and prices, changed daily by the owner | Supabase | **Ideal use case** row: one central menu shared with every student, so the owner updates it once. |
| b) Student's favourite items, kept on the phone | AsyncStorage | **Storage structure** row: simple key-value pairs are enough for a short favourites list. |
| c) Cart, before the order is placed | SQLite | **Offline support** row: works fully on the device, so the cart survives with no internet. |
| d) Confirmed orders, which staff must see | Supabase | **Ideal use case** row: shared orders visible to all cafe staff from the cloud. |
| e) Student's login session | AsyncStorage | **Storage structure** row: a session token fits as one key-value pair. A production app should use Expo SecureStore for tokens. |

### What still works if the internet is down for one hour?

| Data | Result | Why |
|---|---|---|
| Menu and prices | **Stops** (unless already downloaded) | It is read from Supabase only, so a fresh menu cannot be fetched. |
| Favourite items | **Works** | Stored in AsyncStorage on the phone. |
| Cart | **Works** | Stored in local SQLite tables on the phone. |
| Confirmed orders | **Stops** | New orders cannot reach the cafe's Supabase database, so staff do not see them. |
| Login session | **Works for now** | The token is stored locally, but token refresh and server checks fail once it expires. |

So with this design, **three things keep working** (favourites, cart, and the stored session for a while) and **two stop** (a fresh menu and confirmed orders).

### Change one choice to reduce what stops

Change **the menu from Supabase-only to SQLite cache + Supabase sync**.

The app now saves the last downloaded menu in SQLite and reads it first. If the internet is down, students still see the last menu and prices instead of nothing. When the connection returns, the app fetches the current menu from Supabase and updates the local copy, so the owner still maintains one central cloud menu.

Now only **confirmed orders** really stop during the outage (and session refresh pauses). This is fewer failures than before. A production app would also add an offline order queue ("outbox") and sync it when the network returns.

**Conclusion:** Use the cloud for data that students and staff share (menu, confirmed orders), and local storage for phone-specific data and offline work (favourites, cart, cached menu and session).
