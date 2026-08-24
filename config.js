import { SERVICES } from './lib/posters/index.js'

// strip html, trim excerpt to ~280 chars
const excerpt = (html) => {
    const text = String(html || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&[a-z]+;/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    return text.length > 280 ? text.slice(0, 277).trimEnd() + '…' : text
}

export default {
    services: {
        [SERVICES.MASTODON]: {
            instance: 'https://polymaths.social',
            accessToken: 'NMEWYWE5NZKTZTQ5ZI0ZNDNILTK2YTGTMTI5ZTY3ZDG4MMUX',
            visibility: 'public'
        }
    },
    sites: [
        {
            name: "pupontech",
            feed: "https://pupontech.com/rss/",
            // only consider the 10 most recent items in the feed
            transform: {
                getId: (data) => data.guid,
                format: (data) => ({
                    content: `📝 I just posted a new post:\n\n${data.title}\n\n${excerpt(data.contentSnippet || data.content)}\n\n${data.link}`,
                    date: data.isoDate,
                })
            },
            services: [SERVICES.MASTODON]
        }
    ]
}
