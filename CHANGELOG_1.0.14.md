# Desktop 1.0.14

- Tester keys: each tester gets a unique key. The ONLINE button asks for it first, and a key-protected server refuses anyone without a valid one.
- Server: bash server/deploy/newkey.sh Name makes a key; delete the line from realm-keys.txt to remove access. A key works on one device at a time.
- The setup script turns key protection on by default.
