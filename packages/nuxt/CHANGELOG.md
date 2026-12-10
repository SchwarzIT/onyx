# @sit-onyx/nuxt

## 1.2.1

### Patch Changes

- 687b12e: bump `engines.node` definition from `>=20` to `>=22` since Node version 20 is end of life

## 1.2.0

### Minor Changes

- c603e24: feat: support new `OnyxError` component that can be used inside the [error.vue](https://nuxt.com/docs/4.x/directory-structure/app/error) Nuxt page
- e092d4a: feat: implement `createOnyxScrollBehavior` that can be used to correctly scroll to anchors on initial page load and scroll to the top of the page when navigating to a new page. See the [Vue Router scroll behavior](https://router.vuejs.org/guide/advanced/scroll-behavior.html) for how to use it.

### Patch Changes

- 9897126: docs: update links to new Onyx documentation on https://onyx.schwarz

## 1.1.2

### Patch Changes

- c2a89f6: build: generate locales at build time

## 1.1.1

### Patch Changes

- 50997cf: fix(nuxt): Fix loading of i18n locales

  This fixes the following issue / warning:
  `WARN Failed to load messages for locale "en" Failed loading locale (en): /@fs/@sit-onyx/nuxt/dist/runtime/locales/en-US.js — You need to define 'export default' that will return the locale messages.`Ï

## 1.1.0

### Minor Changes

- 416a3ea: feat: support more languages

  The following languages are now supported: Bulgarian, Czech, Spanish, French, Croatian, Italian, Korean (updated), Dutch, Polish, Portuguese, Romanian and Slovak

  For a full list, please refer to the [i18n documentation](https://onyx.schwarz/development/i18n.html#build-in-languages).

## 1.0.1

### Patch Changes

- efab9c7: fix: correctly pass i18n locale to onyx when `language` property is not defined
- Updated dependencies:
  - sit-onyx@1.1.0

## 1.0.0

### Major Changes

- 7fde5eb: We proudly announce:

  ## 🎉 Major release of version 1.0.0 🎉

  _There are no changes to the latest `beta` version._

  Thanks for all your help, bug reports and feature requests that made this possible.
  Our work still continues, we are actively working on new and more features and bug-fixes.

  Meet us at the [SITCON.perform](https://sitcon.schwarz/) in our UXDS Design room.

  With the **1.0.0** release the package API is stable and there won't be any breaking changes until the next major release.
  We don't expect more then one major release per year.

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0

## 1.0.0-beta.315

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.338

## 1.0.0-beta.314

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.335

## 1.0.0-beta.313

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.328

## 1.0.0-beta.312

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.327

## 1.0.0-beta.311

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.325

## 1.0.0-beta.310

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.324

## 1.0.0-beta.309

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.323

## 1.0.0-beta.308

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.320

## 1.0.0-beta.307

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.319

## 1.0.0-beta.306

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.318

## 1.0.0-beta.305

### Patch Changes

- 4804cec: fix(@sit-onyx/nuxt): fix themes not working with nuxt module and layers

## 1.0.0-beta.304

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.314

## 1.0.0-beta.303

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.313

## 1.0.0-beta.302

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.312

## 1.0.0-beta.301

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.311

## 1.0.0-beta.300

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.309

## 1.0.0-beta.299

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.306

## 1.0.0-beta.298

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.304

## 1.0.0-beta.297

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.300

## 1.0.0-beta.296

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.299

## 1.0.0-beta.295

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.296

## 1.0.0-beta.294

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.295

## 1.0.0-beta.293

### Patch Changes

- sit-onyx@1.0.0-beta.294

## 1.0.0-beta.292

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.292

## 1.0.0-beta.291

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.291

## 1.0.0-beta.290

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.290

## 1.0.0-beta.289

### Major Changes

- dedae71: feat(nuxt): auto register onyx locales

  The `registerLocales` option for the onyx module was removed as it is no longer necessary.
  onyx will now automatically detect which locales are used by the project and register the corresponding onyx locales automatically.

  If you are not using IETF's BCP47 names for your locale codes, you must include the `language` property when defining your locales.
  For further details, see the [onyx documentation](https://onyx.schwarz/development/packages/nuxt.html#setup).

  **Old**:

  ```ts
  export default defineNuxtConfig({
    modules: ["@sit-onyx/nuxt", "@nuxtjs/i18n"],
    i18n: {
      defaultLocale: "en-US",
      locales: [
        { code: "en-US", file: "en-US.json" },
        { code: "de", file: "de-DE.json" },
      ],
    },
    onyx: {
      i18n: {
        registerLocales: {
          "en-US": "en-US",
          de: "de-DE",
        },
      },
    },
  });
  ```

  **New**:

  ```ts
  export default defineNuxtConfig({
    modules: ["@sit-onyx/nuxt", "@nuxtjs/i18n"],
    i18n: {
      defaultLocale: "en-US",
      locales: [
        { code: "en-US", file: "en-US.json" },
        // in the "de" example, the langauge property is necessary because the "de" code is not a valid IETF's BCP47 code
        // alternatively, you could remove the language property and change to code to "de-DE"
        { code: "de", language: "de-DE", file: "de-DE.json" },
      ],
    },
  });
  ```

## 1.0.0-beta.288

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.288

## 1.0.0-beta.287

### Patch Changes

- sit-onyx@1.0.0-beta.286

## 1.0.0-beta.286

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.285

## 1.0.0-beta.285

### Patch Changes

- 5e81385: fix(nuxt): always provide onyx plugin

  Previously, the onyx plugin was only registered if Nuxt I18n was used.
  This caused the issue that the router integration did not work when not using i18n.

## 1.0.0-beta.284

### Patch Changes

- sit-onyx@1.0.0-beta.284

## 1.0.0-beta.283

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.283

## 1.0.0-beta.282

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.281

## 1.0.0-beta.281

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.280

## 1.0.0-beta.280

### Major Changes

- c1ee0f0: Nuxt 4 is supported now which means you need to update your project to Nuxt 4 as well when using the `@sit-onyx/nuxt` or `@sit-onyx/nuxt-docs` package

  The Nuxt I18n integration of `@sit-onyx/nuxt` now also no longer supports the `iso` property when defining locales which means to need to use `@nuxtjs/i18n >= 9.0.0`, see [Nuxt I18n docs](https://v9.i18n.nuxtjs.org/docs/guide/migrating/)

## 1.0.0-beta.279

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.278

## 1.0.0-beta.278

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.277

## 1.0.0-beta.277

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.276

## 1.0.0-beta.276

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.275

## 1.0.0-beta.275

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.274

## 1.0.0-beta.274

### Major Changes

- 928de9f: remove digits, kaufland and lidl theme since they are now only available for internal Schwarz employees

  For further information and migration instructions, see our [theming docs](https://onyx.schwarz/development/theming.html)

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.272

## 1.0.0-beta.273

### Major Changes

- 1911f6c: feat(dist)!: Removed commonjs builds
  - **BREAKING CHANGE:** We dropped commonjs (cjs) builds and packages are now shipped as a [pure esm package](https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c#pure-esm-package). Node >= 18 is required.

### Patch Changes

- sit-onyx@1.0.0-beta.271

## 1.0.0-beta.272

### Patch Changes

- sit-onyx@1.0.0-beta.270

## 1.0.0-beta.271

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.269

## 1.0.0-beta.270

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.268

## 1.0.0-beta.269

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.267

## 1.0.0-beta.268

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.266

## 1.0.0-beta.267

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.265

## 1.0.0-beta.266

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.264

## 1.0.0-beta.265

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.263

## 1.0.0-beta.264

### Patch Changes

- sit-onyx@1.0.0-beta.262

## 1.0.0-beta.263

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.261

## 1.0.0-beta.262

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.260

## 1.0.0-beta.261

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.259

## 1.0.0-beta.260

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.258

## 1.0.0-beta.259

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.257

## 1.0.0-beta.258

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.256

## 1.0.0-beta.257

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.255

## 1.0.0-beta.256

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.254

## 1.0.0-beta.255

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.253

## 1.0.0-beta.254

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.252

## 1.0.0-beta.253

### Patch Changes

- sit-onyx@1.0.0-beta.251

## 1.0.0-beta.252

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.250

## 1.0.0-beta.251

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.249

## 1.0.0-beta.250

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.248

## 1.0.0-beta.249

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.247

## 1.0.0-beta.248

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.246

## 1.0.0-beta.247

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.245

## 1.0.0-beta.246

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.244

## 1.0.0-beta.245

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.243

## 1.0.0-beta.244

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.242

## 1.0.0-beta.243

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.241

## 1.0.0-beta.242

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.240

## 1.0.0-beta.241

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.239

## 1.0.0-beta.240

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.238

## 1.0.0-beta.239

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.237

## 1.0.0-beta.238

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.236

## 1.0.0-beta.237

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.235

## 1.0.0-beta.236

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.234

## 1.0.0-beta.235

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.233

## 1.0.0-beta.234

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.232

## 1.0.0-beta.233

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.231

## 1.0.0-beta.232

### Patch Changes

- sit-onyx@1.0.0-beta.230

## 1.0.0-beta.231

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.229

## 1.0.0-beta.230

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.228

## 1.0.0-beta.229

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.227

## 1.0.0-beta.228

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.226

## 1.0.0-beta.227

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.225

## 1.0.0-beta.226

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.224

## 1.0.0-beta.225

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.223

## 1.0.0-beta.224

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.222

## 1.0.0-beta.223

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.221

## 1.0.0-beta.222

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.220

## 1.0.0-beta.221

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.219

## 1.0.0-beta.220

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.218

## 1.0.0-beta.219

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.217

## 1.0.0-beta.218

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.216

## 1.0.0-beta.217

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.215

## 1.0.0-beta.216

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.214

## 1.0.0-beta.215

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.213

## 1.0.0-beta.214

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.212

## 1.0.0-beta.213

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.211

## 1.0.0-beta.212

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.210

## 1.0.0-beta.211

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.209

## 1.0.0-beta.210

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.208

## 1.0.0-beta.209

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.207

## 1.0.0-beta.208

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.206

## 1.0.0-beta.207

### Patch Changes

- sit-onyx@1.0.0-beta.205

## 1.0.0-beta.206

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.204

## 1.0.0-beta.205

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.203

## 1.0.0-beta.204

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.202

## 1.0.0-beta.203

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.201

## 1.0.0-beta.202

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.200

## 1.0.0-beta.201

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.199

## 1.0.0-beta.200

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.198

## 1.0.0-beta.199

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.197

## 1.0.0-beta.198

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.196

## 1.0.0-beta.197

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.195

## 1.0.0-beta.196

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.194

## 1.0.0-beta.195

### Patch Changes

- sit-onyx@1.0.0-beta.193

## 1.0.0-beta.194

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.192

## 1.0.0-beta.193

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.191

## 1.0.0-beta.192

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.190

## 1.0.0-beta.191

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.189

## 1.0.0-beta.190

### Major Changes

- 7d52457: - feat(OnyxNavItem): OnyxNavItem is universal usable and nestable.
  - feat!(OnyxNavButton): removed `OnyxNavButton`, use `OnyxNavItem` instead.

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.188

## 1.0.0-beta.189

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.187

## 1.0.0-beta.188

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.186

## 1.0.0-beta.187

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.185

## 1.0.0-beta.186

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.184

## 1.0.0-beta.185

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.183

## 1.0.0-beta.184

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.182

## 1.0.0-beta.183

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.181

## 1.0.0-beta.182

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.180

## 1.0.0-beta.181

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.179

## 1.0.0-beta.180

### Patch Changes

- sit-onyx@1.0.0-beta.178

## 1.0.0-beta.179

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.177

## 1.0.0-beta.178

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.176

## 1.0.0-beta.177

### Patch Changes

- 0426ecd: Re-enable cssnano extension "calc" to optimize css calc expressions during build. This had to be disabled until now because of a bug in the extension. (See: https://github.com/postcss/postcss-calc/issues/210)

## 1.0.0-beta.176

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.175

## 1.0.0-beta.175

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.174

## 1.0.0-beta.174

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.173

## 1.0.0-beta.173

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.172

## 1.0.0-beta.172

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.171

## 1.0.0-beta.171

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.170

## 1.0.0-beta.170

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.169

## 1.0.0-beta.169

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.168

## 1.0.0-beta.168

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.167

## 1.0.0-beta.167

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.166

## 1.0.0-beta.166

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.165

## 1.0.0-beta.165

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.164

## 1.0.0-beta.164

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.163

## 1.0.0-beta.163

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.162

## 1.0.0-beta.162

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.161

## 1.0.0-beta.161

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.160

## 1.0.0-beta.160

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.159

## 1.0.0-beta.159

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.158

## 1.0.0-beta.158

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.157

## 1.0.0-beta.157

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.156

## 1.0.0-beta.156

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.155

## 1.0.0-beta.155

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.154

## 1.0.0-beta.154

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.153

## 1.0.0-beta.153

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.152

## 1.0.0-beta.152

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.151

## 1.0.0-beta.151

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.150

## 1.0.0-beta.150

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.149

## 1.0.0-beta.149

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.148

## 1.0.0-beta.148

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.147

## 1.0.0-beta.147

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.146

## 1.0.0-beta.146

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.145

## 1.0.0-beta.145

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.144

## 1.0.0-beta.144

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.143

## 1.0.0-beta.143

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.142

## 1.0.0-beta.142

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.141

## 1.0.0-beta.141

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.140

## 1.0.0-beta.140

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.139

## 1.0.0-beta.139

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.138

## 1.0.0-beta.138

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.137

## 1.0.0-beta.137

### Patch Changes

- sit-onyx@1.0.0-beta.136

## 1.0.0-beta.136

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.135

## 1.0.0-beta.135

### Patch Changes

- sit-onyx@1.0.0-beta.134

## 1.0.0-beta.134

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.133

## 1.0.0-beta.133

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.132

## 1.0.0-beta.132

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.131

## 1.0.0-beta.131

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.130

## 1.0.0-beta.130

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.129

## 1.0.0-beta.129

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.128

## 1.0.0-beta.128

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.127

## 1.0.0-beta.127

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.126

## 1.0.0-beta.126

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.125

## 1.0.0-beta.125

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.124

## 1.0.0-beta.124

### Patch Changes

- sit-onyx@1.0.0-beta.123

## 1.0.0-beta.123

### Patch Changes

- sit-onyx@1.0.0-beta.122

## 1.0.0-beta.122

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.121

## 1.0.0-beta.121

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.120

## 1.0.0-beta.120

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.119

## 1.0.0-beta.119

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.118

## 1.0.0-beta.118

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.117

## 1.0.0-beta.117

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.116

## 1.0.0-beta.116

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.115

## 1.0.0-beta.115

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.114

## 1.0.0-beta.114

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.113

## 1.0.0-beta.113

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.112

## 1.0.0-beta.112

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.111

## 1.0.0-beta.111

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.110

## 1.0.0-beta.110

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.109

## 1.0.0-beta.109

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.108

## 1.0.0-beta.108

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.107

## 1.0.0-beta.107

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.106

## 1.0.0-beta.106

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.105

## 1.0.0-beta.105

### Patch Changes

- sit-onyx@1.0.0-beta.104

## 1.0.0-beta.104

### Patch Changes

- sit-onyx@1.0.0-beta.103

## 1.0.0-beta.103

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.102

## 1.0.0-beta.102

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.101

## 1.0.0-beta.101

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.100

## 1.0.0-beta.100

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.99

## 1.0.0-beta.99

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.98

## 1.0.0-beta.98

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.97

## 1.0.0-beta.97

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.96

## 1.0.0-beta.96

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.95

## 1.0.0-beta.95

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.94

## 1.0.0-beta.94

### Patch Changes

- sit-onyx@1.0.0-beta.93

## 1.0.0-beta.93

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.92

## 1.0.0-beta.92

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.91

## 1.0.0-beta.91

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.90

## 1.0.0-beta.90

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.89

## 1.0.0-beta.89

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.88

## 1.0.0-beta.88

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.87

## 1.0.0-beta.87

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.86

## 1.0.0-beta.86

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.85

## 1.0.0-beta.85

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.84

## 1.0.0-beta.84

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.83

## 1.0.0-beta.83

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.82

## 1.0.0-beta.82

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.81

## 1.0.0-beta.81

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.80

## 1.0.0-beta.80

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.79

## 1.0.0-beta.79

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.78

## 1.0.0-beta.78

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.77

## 1.0.0-beta.77

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.76

## 1.0.0-beta.76

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.75

## 1.0.0-beta.75

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.74

## 1.0.0-beta.74

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.73

## 1.0.0-beta.73

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.72

## 1.0.0-beta.72

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.71

## 1.0.0-beta.71

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.70

## 1.0.0-beta.70

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.69

## 1.0.0-beta.69

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.68

## 1.0.0-beta.68

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.67

## 1.0.0-beta.67

### Patch Changes

- sit-onyx@1.0.0-beta.66

## 1.0.0-beta.66

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.65

## 1.0.0-beta.65

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.64

## 1.0.0-beta.64

### Patch Changes

- sit-onyx@1.0.0-beta.63

## 1.0.0-beta.63

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.62

## 1.0.0-beta.62

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.61

## 1.0.0-beta.61

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.60

## 1.0.0-beta.60

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.59

## 1.0.0-beta.59

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.58

## 1.0.0-beta.58

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.57

## 1.0.0-beta.57

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.56

## 1.0.0-beta.56

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.55

## 1.0.0-beta.55

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.54

## 1.0.0-beta.54

### Patch Changes

- sit-onyx@1.0.0-beta.53

## 1.0.0-beta.53

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.52

## 1.0.0-beta.52

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.51

## 1.0.0-beta.51

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.50

## 1.0.0-beta.50

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.49

## 1.0.0-beta.49

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.48

## 1.0.0-beta.48

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.47

## 1.0.0-beta.47

### Patch Changes

- sit-onyx@1.0.0-beta.46

## 1.0.0-beta.46

### Patch Changes

- sit-onyx@1.0.0-beta.45

## 1.0.0-beta.45

### Patch Changes

- sit-onyx@1.0.0-beta.44

## 1.0.0-beta.44

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.43

## 1.0.0-beta.43

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.42

## 1.0.0-beta.42

### Patch Changes

- sit-onyx@1.0.0-beta.41

## 1.0.0-beta.41

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.40

## 1.0.0-beta.40

### Minor Changes

- dfa58b8: feat: provide toasts

  The Nuxt plugin now registers the `createOnyx()` Vue plugin which also provides [toasts](https://storybook.onyx.schwarz/?path=/docs/feedback-toast--docs). So you no longer need to manually provide them, so if you have something like the following in your code, you can remove it:

  ```ts
  provide(TOAST_PROVIDER_INJECTION_KEY, createToastProvider());
  ```

  Also the i18n integration that syncs your nuxt-i18n locale with onyx now also supports the `locale.language` key since `locale.iso` is deprecated.

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.39

## 1.0.0-beta.39

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.38

## 1.0.0-beta.38

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.37

## 1.0.0-beta.37

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.36

## 1.0.0-beta.36

### Patch Changes

- sit-onyx@1.0.0-beta.35

## 1.0.0-beta.35

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.34

## 1.0.0-beta.34

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.33

## 1.0.0-beta.33

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.32

## 1.0.0-beta.32

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.31

## 1.0.0-beta.31

### Major Changes

- d7b68e0: feat: remove inline font families from bundle

  onyx now no longer bundles/inlines the recommend font families because they got bundled by Vite into the main `style.css` file as base64 encoded URL.
  This had negative impact on performance, tree-shaking and bundle size.

  From now on, you need to install and import the font families manually. For more information see our [typography docs](https://onyx.schwarz/development/typography.html#installation).

  For Nuxt, you can run

  ```sh
  npm install -D @fontsource-variable/source-sans-3 @fontsource-variable/source-code-pro
  ```

  and then import them in your `nuxt.config.ts`:

  ```ts
  export default defineNuxtConfig({
    css: ["@fontsource-variable/source-sans-3", "@fontsource-variable/source-code-pro"],
  });
  ```

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.30

## 1.0.0-beta.30

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.29

## 1.0.0-beta.29

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.28

## 1.0.0-beta.28

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.27

## 1.0.0-beta.27

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.26

## 1.0.0-beta.26

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.25

## 1.0.0-beta.25

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.24

## 1.0.0-beta.24

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.23

## 1.0.0-beta.23

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.22

## 1.0.0-beta.22

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.21

## 1.0.0-beta.21

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.20

## 1.0.0-beta.20

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.19

## 1.0.0-beta.19

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.18

## 1.0.0-beta.18

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.17

## 1.0.0-beta.17

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.16

## 1.0.0-beta.16

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.15

## 1.0.0-beta.15

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.14

## 1.0.0-beta.14

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.13

## 1.0.0-beta.13

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.12

## 1.0.0-beta.12

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.11

## 1.0.0-beta.11

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.10

## 1.0.0-beta.10

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.9

## 1.0.0-beta.9

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.8

## 1.0.0-beta.8

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.7

## 1.0.0-beta.7

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.6

## 1.0.0-beta.6

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.5

## 1.0.0-beta.5

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.4

## 1.0.0-beta.4

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.3

## 1.0.0-beta.3

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.2

## 1.0.0-beta.2

### Minor Changes

- 3385622: Support themes in nuxt module

## 1.0.0-beta.1

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.1

## 1.0.0-beta.0

### Major Changes

- bf3ea0a: release beta version

  🎉 onyx is now beta! There are no breaking changes to the last `1.0.0.-alpha.*` version

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-beta.0

## 1.0.0-alpha.47

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.165

## 1.0.0-alpha.46

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.164

## 1.0.0-alpha.45

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.163

## 1.0.0-alpha.44

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.162

## 1.0.0-alpha.43

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.161

## 1.0.0-alpha.42

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.160

## 1.0.0-alpha.41

### Major Changes

- 981495f: Require mapping of onyx locales to the project ones.

  This change was necessary because registering all languages supported by onyx would force the project to also support them due to the way locales are merged by nuxt-i18n.

### Patch Changes

- 981495f: Only show registration order warning if nuxt-i18n is used

## 1.0.0-alpha.40

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.159

## 1.0.0-alpha.39

### Patch Changes

- 5b1aab0: fix(nuxt): i18n locales not resolvable

  Prevents error on application start:

  ERROR ENOENT: no such file or directory, open '/node_modules/@sit-onyx/nuxt/dist/runtime/locales/de-DE.ts'

## 1.0.0-alpha.38

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.158

## 1.0.0-alpha.37

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.157

## 1.0.0-alpha.36

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.156

## 1.0.0-alpha.35

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.155

## 1.0.0-alpha.34

### Minor Changes

- 529a84f: feat(nuxt): integrate @nuxtjs/i18n into onyx nuxt module

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.154

## 1.0.0-alpha.33

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.153

## 1.0.0-alpha.32

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.152

## 1.0.0-alpha.31

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.151

## 1.0.0-alpha.30

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.150

## 1.0.0-alpha.29

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.149

## 1.0.0-alpha.28

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.148

## 1.0.0-alpha.27

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.147

## 1.0.0-alpha.26

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.146

## 1.0.0-alpha.25

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.145

## 1.0.0-alpha.24

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.144

## 1.0.0-alpha.23

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.143

## 1.0.0-alpha.22

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.142

## 1.0.0-alpha.21

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.141

## 1.0.0-alpha.20

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.140

## 1.0.0-alpha.19

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.139

## 1.0.0-alpha.18

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.138

## 1.0.0-alpha.17

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.137

## 1.0.0-alpha.16

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.136

## 1.0.0-alpha.15

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.135

## 1.0.0-alpha.14

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.134

## 1.0.0-alpha.13

### Patch Changes

- sit-onyx@1.0.0-alpha.133

## 1.0.0-alpha.12

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.132

## 1.0.0-alpha.11

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.131

## 1.0.0-alpha.10

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.130

## 1.0.0-alpha.9

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.129

## 1.0.0-alpha.8

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.128

## 1.0.0-alpha.7

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.127

## 1.0.0-alpha.6

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.126

## 1.0.0-alpha.5

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.125

## 1.0.0-alpha.4

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.124

## 1.0.0-alpha.3

### Patch Changes

- Updated dependencies
  - sit-onyx@1.0.0-alpha.123

## 0.0.1-alpha.2

### Patch Changes

- 1c541ae: fix dev mode of module caused by postcss issue

## 0.0.1-alpha.1

### Patch Changes

- 585f2f5: fix build issue in nuxt projects using @sit-onyx/nuxt

## 0.0.1-alpha.0

### Patch Changes

- 25893ed: feat: add nuxt module to easily integrate onyx into nuxt projects
  - Add the global styles to the nuxt project
  - Auto imports all onyx components
  - Add nuxt section to the getting started guide
