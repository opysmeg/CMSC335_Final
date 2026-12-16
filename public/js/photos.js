// Retrieve free-license article photographs and their source attribution.
const wiki = 'https://en.wikipedia.org/w/api.php';
async function query(params) {
    const response = await fetch(wiki + '?' + new URLSearchParams({
        action: 'query',
        format: 'json',
        origin: '*',
        ...params
    }), {
        signal: AbortSignal.timeout(10000)
    });
    if (!response.ok)
        throw new Error('Photo service unavailable');
    return (await response.json()).query;
}
async function loadPhoto(element) {
    const title = element.dataset.photo;
    const hero = element.classList.contains('hero');
    const caption = document.getElementById('photo-credit-list');
    try {
        const result = await query({
            titles: title,
            redirects: '1',
            prop: 'pageimages',
            piprop: 'thumbnail|name',
            pithumbsize: hero ? '1200' : '640',
            pilicense: 'free'
        });
        const page = Object.values(result.pages)[0];
        if (!page.thumbnail || !page.pageimage)
            throw new Error('No free photo');
        const details = await query({
            titles: 'File:' + page.pageimage,
            prop: 'imageinfo',
            iiprop: 'url|extmetadata'
        });
        const info = Object.values(details.pages)[0].imageinfo?.[0];
        if (!info?.descriptionurl)
            throw new Error('No attribution');
        const img = document.createElement('img');
        img.src = page.thumbnail.source;
        img.alt = title;
        if (hero) {
            img.className = 'hero-image';
            element.prepend(img);
        }
        else
            element.querySelector('.photo-placeholder').replaceWith(img);
        const meta = info.extmetadata || {};
        const plain = value => new DOMParser().parseFromString(value || '', 'text/html').body.textContent;
        const link = document.createElement('a');
        link.href = info.descriptionurl;
        link.textContent = 'Photo: ' + (plain(meta.Artist?.value) || 'source') + ' · ' + (plain(meta.LicenseShortName?.value) || 'license details');
        const entry = document.createElement('p');
        entry.append(document.createTextNode(title + ': '), link);
        caption.append(entry);
        document.getElementById('photo-credits').hidden = false;
    }
    catch (error) {
        if (!hero)
            element.querySelector('.photo-placeholder').textContent = 'Photograph unavailable';
    }
}
document.querySelectorAll('[data-photo]').forEach(loadPhoto);
