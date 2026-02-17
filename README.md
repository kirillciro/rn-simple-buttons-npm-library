# rn-simple-buttons

My first React Native UI library: a tiny set of reusable buttons.

## Installation

```sh
npm install rn-simple-buttons
```

If you haven't published yet, you can also install from a local tarball:

```sh
# from the library folder
npm pack

# from your app
npm i ../path/to/rn-simple-buttons-0.1.0.tgz
```

## Usage

```js
import { Button } from 'rn-simple-buttons';

// ...

export function Example() {
  return (
    <Button
      title="Tap me"
      variant="primary"
      onPress={() => console.log('pressed')}
    />
  );
}
```

## Development

Build the library:

```sh
yarn build
```

Create an npm-style tarball for testing installs:

```sh
yarn pack
```

Run the example app:

```sh
yarn example
yarn workspace rn-simple-buttons-example start
```

## Publishing

```sh
npm login
npm publish
```

If npm requires 2FA, publish with an OTP code:

```sh
npm publish --otp=123456
```

## Contributing

- [Development workflow](CONTRIBUTING.md#development-workflow)
- [Sending a pull request](CONTRIBUTING.md#sending-a-pull-request)
- [Code of conduct](CODE_OF_CONDUCT.md)

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
