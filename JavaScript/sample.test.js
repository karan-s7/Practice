function forEachObject(obj, callback) {
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            callback(obj[key]);
        }
    }
}
