import {
	getMarketplaceCategories,
	getMarketplaceProviderById,
	getMarketplaceProviders,
	getFeaturedProviders,
	searchMarketplaceProviders,
} from "./marketplace";

export const getCategories = getMarketplaceCategories;
export const getDemoWorkers = getMarketplaceProviders;
export const getWorkerById = getMarketplaceProviderById;
export const listAllDemoWorkers = getMarketplaceProviders;
export const getFeaturedProvidersList = getFeaturedProviders;
export const searchProviders = searchMarketplaceProviders;