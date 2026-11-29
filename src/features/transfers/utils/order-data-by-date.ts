
export const orderDataByDate = (data: any[]) => {
    const sortedTransfers = data.slice();
    sortedTransfers.sort((a, b) => {
        if (a.date > b.date) return -1;
        if (a.date < b.date) return 1;
        return 0;
    });
    return sortedTransfers;
}
