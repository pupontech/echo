import helpers from './lib/helpers.js'
import presets from './lib/presets.js'
import { SERVICES } from './lib/posters/index.js'

export default {
    services: {
        // Mastodon and Mastodon-compatible servers (GoToSocial, Pleroma, Akkoma, etc.)
        //
        // IMPORTANT: the config key is `instance` (NOT `instanceUrl`) —
        // lib/posters/mastodon.js reads `config.instance`.
        [SERVICES.MASTODON]: {
            instance: 'https://social.lol', // base URL of your server, e.g. a GoToSocial instance: https://gotosocial.example.com
            accessToken: '***', // create an app under Preferences > Development on your server to get a token
            visibility: 'public' // public | unlisted | private | direct
        },
        [SERVICES.MICROBLOG]: {
            siteUrl: '', // https://mycoolname.micro.blog
            apiKey: *** // get an API from https://micro.blog/account/apps
        }
    },
    sites: [
        {
            name: "example.com",
            feed: "http://example.com/feed",
            categories: ["my category"],
            transform: presets.default,
            services: [SERVICES.MICROBLOG]
        },
        // For Ghost blogs, use the ghost preset: Ghost RSS feeds use <guid>
        // instead of <id>, so the default preset produces undefined IDs.
        //
        // You can also customise the posted content via transform.format,
        // e.g. title + excerpt + link:
        //
        // {
        //     name: "myblog",
        //     feed: "https://myblog.com/rss/",
        //     transform: {
        //         getId: presets.ghost.getId,
        //         format: (data) => ({
        //             content: `${data.title}\n\n${data.link}`,
        //             date: data.isoDate,
        //         })
        //     },
        //     services: [SERVICES.MASTODON]
        // }
    ]
}
