# BookEasy

A **Wellness & Beauty** service booking app built with **Expo**, **TypeScript**, and **Expo Router**. Browse services, book appointments in four steps, and manage bookings locally with AsyncStorage.

## Quick start

```bash
npm install
npm start
```

Then press `i` for iOS simulator or `a` for Android emulator.

## Tech stack

- Expo SDK 56 + React Native + TypeScript
- Expo Router (file-based navigation)
- Zustand (booking draft state)
- AsyncStorage (bookings & profile persistence)
- Mock JSON data for services and staff

## Booking flow

```
Welcome (Guest)
    ↓
Explore → Service Detail → [Book Now]
    ↓
┌─────────────────────────────────────────────────────────┐
│  Step 1: Service      (skipped if pre-selected)         │
│  Step 2: Professional (optional · "Any available")      │
│  Step 3: Date & Time  (calendar + slot grid)            │
│  Step 4: Confirm      (summary + customer form)         │
└─────────────────────────────────────────────────────────┘
    ↓
Success (reference ID) → Bookings tab (Upcoming)
```

**Reschedule:** Booking Detail → Date & Time (draft prefilled) → Confirm  
**Cancel:** Booking Detail → confirm dialog → status `Cancelled` → Past tab

## Project structure

```
app/                 # Screens (Expo Router)
  (tabs)/            # Explore, Bookings, Profile
  booking/           # 4-step flow + success
  category/          # Services by category
  service/           # Service detail
  booking-detail/    # View / reschedule / cancel
components/          # ServiceCard, SlotGrid, ProgressHeader, …
store/               # Zustand stores
data/                # services.json, staff.json
utils/               # Slot generator, booking helpers
types/               # TypeScript models
constants/           # Theme, categories, business info
```

## Mock data

- **8 services** across Hair, Spa, Nails, Wellness
- **5 staff** with service assignments and per-staff slot patterns
- Slots: next **14 days**, **9:00 AM–5:00 PM** every **30 min**
- ~20% of slots randomly marked unavailable (seeded per staff)
- Real bookings from AsyncStorage also block slots

## Features checklist

| Feature | Status |
|--------|--------|
| End-to-end booking → Upcoming | ✅ |
| Cancel / reschedule | ✅ |
| Past vs Upcoming by datetime | ✅ |
| Disabled slots not selectable | ✅ |
| Form validation on confirm | ✅ |
| Light / dark / system theme | ✅ |
| Profile persisted | ✅ |

## Theme

Primary teal/green palette in `constants/theme.ts`. Toggle under **Profile → Theme**.

## License

MIT
