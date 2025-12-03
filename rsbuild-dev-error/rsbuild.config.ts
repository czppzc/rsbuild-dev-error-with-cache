import { defineConfig } from '@rsbuild/core'
import { pluginBasicSsl } from '@rsbuild/plugin-basic-ssl'
import { pluginNodePolyfill } from '@rsbuild/plugin-node-polyfill'
import { pluginReact } from '@rsbuild/plugin-react'

export default defineConfig({
  plugins: [
    pluginReact(),
    pluginBasicSsl(),
    pluginNodePolyfill()
  ],
  server: {
    host: 'localhost',
    strictPort: true,
    open: '/rsbuile-dev/test-one'
  },
  html: {
    template: './public/index.html'  
  },
  // tools: {
  //   rspack: {
  //     experiments: {
  //       lazyBarrel: false
  //     }
  //   }
  // },
  dev: {
    lazyCompilation: {
      imports: true
    },
    client: {
      overlay: false
    }
  },
  performance: {
    buildCache: true
  },
  source: {
    decorators: {
      version: 'legacy'
    },
    include: ['react-dnd', 'dnd-core']
  },
  output: {
    cssModules: {
      localIdentName: '[folder]_[local]__[hash:base64:5]'
    },
    distPath: {
      root: 'build'
    },
    filename: {
      js: `[name].[contenthash:8].js`
    },
    sourceMap: true,
    overrideBrowserslist: ['> 0.5%', 'not dead', 'IE 11'],
    polyfill: 'entry',
    minify: false
  }
})
