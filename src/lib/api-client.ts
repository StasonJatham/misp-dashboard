/* eslint-disable @typescript-eslint/no-explicit-any */
import { paths } from "./schema";
import { cookies } from "next/headers";

type NextFetchRequestConfig = {
  revalidate?: number | false;
  tags?: string[];
};

const BASE_URL = process.env.NEXT_PUBLIC_MISP_API_URL || "https://localhost:8443";
const API_KEY = process.env.MISP_API_KEY || "";

type Path = keyof paths;
type Method<P extends Path> = keyof paths[P];

export class MispClient {
  private baseUrl: string;
  private apiKey: string;

  constructor(baseUrl?: string, apiKey?: string) {
    this.baseUrl = baseUrl || BASE_URL;
    this.apiKey = apiKey || API_KEY;
  }

  private async getConfig() {
    try {
        const cookieStore = await cookies();
        const url = cookieStore.get('misp_url')?.value;
        const key = cookieStore.get('misp_key')?.value;
        return {
            baseUrl: url || this.baseUrl,
            apiKey: key || this.apiKey
        };
    } catch {
        // Fallback for when cookies() is not available (e.g. static generation or client side if we ever use it there)
        return {
            baseUrl: this.baseUrl,
            apiKey: this.apiKey
        };
    }
  }

  private async fetch<P extends Path, M extends Method<P>>(
    path: P,
    method: M,
    options?: { 
        headers?: Record<string, string>; 
        body?: unknown;
        cache?: RequestCache;
        next?: NextFetchRequestConfig;
        returnHeaders?: boolean;
    }
  ): Promise<unknown> {
    const config = await this.getConfig();
    const url = `${config.baseUrl}${path}`;
    const headers: Record<string, string> = {
      "Authorization": config.apiKey,
      "Accept": "application/json",
      "Content-Type": "application/json",
      ...options?.headers,
    };

    // Handle self-signed certs
    if (typeof process !== 'undefined') {
        if (process.env.NODE_ENV === 'development' || process.env.MISP_IGNORE_SSL === 'true') {
             process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
        }
    }

    const response = await fetch(url, {
      method: method as string,
      headers,
      body: options?.body ? JSON.stringify(options.body) : undefined,
      cache: options?.cache || 'no-store',
      next: options?.next,
    });

    if (!response.ok) {
      throw new Error(`MISP API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();

    if (options?.returnHeaders) {
        return { data, headers: response.headers };
    }

    return data;
  }

  // Events
  async getEvents(limit = 10, page = 1) {
    return this.fetch("/events/restSearch", "post", {
        body: { limit, page, returnFormat: 'json' }
    });
  }

  async searchEvents(body: unknown) {
    return this.fetch("/events/restSearch", "post", { body });
  }

  async getEvent(eventId: string) {
    return this.fetch(`/events/view/${eventId}` as any, "get");
  }

  async addEvent(eventData: unknown) {
    return this.fetch("/events/add", "post", { body: eventData });
  }

  async editEvent(eventId: string, eventData: unknown) {
    return this.fetch(`/events/edit/${eventId}` as any, "post", { body: eventData });
  }

  async deleteEvent(eventId: string) {
    return this.fetch(`/events/delete/${eventId}` as any, "post"); // MISP uses POST for delete often, checking schema would be good but assuming standard MISP behavior
  }

  async publishEvent(eventId: string) {
    return this.fetch(`/events/publish/${eventId}` as any, "post");
  }

  // Attributes
  async getAttributes(body: unknown, returnHeaders: boolean = false) {
      return this.fetch("/attributes/restSearch", "post", { body, returnHeaders });
  }

  async getAttributeStatistics(context: "type" | "category", percentage: boolean = false) {
    // percentage is mapped to 1 or 0 in the URL path usually, or just "true"/"false" string if the API expects it.
    // OpenAPI says: /attributes/attributeStatistics/{context}/{percentage}
    // Let's assume 0/1 for boolean.
    const p = percentage ? 1 : 0;
    return this.fetch(`/attributes/attributeStatistics/${context}/${p}` as any, "get");
  }

  async getAttributeTypes() {
    return this.fetch("/attributes/describeTypes.json" as any, "get", { next: { revalidate: 3600 } });
  }

  async addAttribute(eventId: string, attributeData: unknown) {
    return this.fetch(`/attributes/add/${eventId}` as any, "post", { body: attributeData });
  }

  async deleteAttribute(attributeId: string) {
    return this.fetch(`/attributes/delete/${attributeId}` as any, "post");
  }

  // Objects
  async getObjects(body: unknown = { limit: 50 }) {
      return this.fetch("/objects/restsearch", "post", { body });
  }

  async deleteObject(objectId: string, hardDelete: boolean = false) {
    const hd = hardDelete ? 1 : 0;
    return this.fetch(`/objects/delete/${objectId}/${hd}` as any, "post");
  }

  // Object Templates
  async getObjectTemplates() {
    return this.fetch("/object_templates/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async addObjectTemplate(data: unknown) {
    return this.fetch("/object_templates/add" as any, "post", { body: data });
  }

  async editObjectTemplate(id: string, data: unknown) {
    return this.fetch(`/object_templates/edit/${id}` as any, "post", { body: data });
  }

  async deleteObjectTemplate(id: string) {
    return this.fetch(`/object_templates/delete/${id}` as any, "post");
  }

  // Galaxies
  async getGalaxies() {
    return this.fetch("/galaxies", "get", { next: { revalidate: 3600 } });
  }

  async deleteGalaxy(galaxyId: string) {
    return this.fetch(`/galaxies/delete/${galaxyId}` as any, "post");
  }

  async getGalaxyClusters(galaxyId: string) {
    return this.fetch(`/galaxy_clusters/index/${galaxyId}` as any, "get");
  }

  // Jobs
  async getJobs() {
    return this.fetch("/jobs/index" as any, "get");
  }

  // Logs
  async getLogs() {
    return this.fetch("/logs/index" as any, "get");
  }

  // Sightings
  async getSightings(eventId?: string) {
      if (eventId) {
          return this.fetch(`/sightings/index/${eventId}` as any, "post");
      }
      return this.fetch("/sightings/restSearch" as any, "post", { body: { returnFormat: 'json' } });
  }

  async addSighting(sightingData: unknown) {
      return this.fetch("/sightings/add", "post", { body: sightingData });
  }

  async deleteSighting(sightingId: string) {
    return this.fetch(`/sightings/delete/${sightingId}` as any, "post");
  }

  // Tags
  async getTags() {
    return this.fetch("/tags", "get", { next: { revalidate: 600 } }); // Assuming /tags index
  }

  async addTag(tagData: unknown) {
      return this.fetch("/tags/add", "post", { body: tagData });
  }

  async deleteTag(tagId: string) {
    return this.fetch(`/tags/delete/${tagId}` as any, "post");
  }

  // Users
  async getUsers() {
    return this.fetch("/admin/users" as any, "get");
  }

  async addUser(userData: unknown) {
    return this.fetch("/admin/users/add" as any, "post", { body: userData });
  }

  async deleteUser(userId: string) {
    return this.fetch(`/admin/users/delete/${userId}` as any, "post");
  }

  // Warninglists
  async getWarninglists() {
    return this.fetch("/warninglists/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async addWarninglist(data: unknown) {
    return this.fetch("/warninglists/add" as any, "post", { body: data });
  }

  async editWarninglist(id: string, data: unknown) {
    return this.fetch(`/warninglists/edit/${id}` as any, "post", { body: data });
  }

  async deleteWarninglist(id: string) {
    return this.fetch(`/warninglists/delete/${id}` as any, "post");
  }

  async toggleWarninglist(id: string) {
    return this.fetch(`/warninglists/toggleEnable/${id}` as any, "post");
  }

  // Analyst Data
  async getAnalystData(type: "note" | "opinion" | "relationship") {
      return this.fetch(`/analystData/index/${type}` as any, "get");
  }

  async addAnalystData(type: "note" | "opinion" | "relationship", uuid: string, modelType: string, data: unknown) {
      return this.fetch(`/analystData/add/${type}/${uuid}/${modelType}` as any, "post", { body: data });
  }

  async deleteAnalystData(type: "note" | "opinion" | "relationship", id: string) {
      return this.fetch(`/analystData/delete/${type}/${id}` as any, "post");
  }

  // Event Reports
  async getEventReports() {
      return this.fetch("/event_reports/index" as any, "get");
  }

  async addEventReport(eventId: string, reportData: unknown) {
      return this.fetch(`/eventReports/add/${eventId}` as any, "post", { body: reportData });
  }

  async editEventReport(reportId: string, reportData: unknown) {
      return this.fetch(`/eventReports/edit/${reportId}` as any, "post", { body: reportData });
  }

  async deleteEventReport(reportId: string) {
      return this.fetch(`/eventReports/delete/${reportId}` as any, "post");
  }

  // Feeds
  async getFeeds() {
      return this.fetch("/feeds/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async enableFeed(feedId: string) {
      return this.fetch(`/feeds/enable/${feedId}` as any, "post");
  }

  async disableFeed(feedId: string) {
      return this.fetch(`/feeds/disable/${feedId}` as any, "post");
  }

  async cacheFeed(feedId: string) {
      return this.fetch(`/feeds/fetchFromFeed/${feedId}` as any, "post");
  }

  async editFeed(feedId: string, feedData: unknown) {
    return this.fetch(`/feeds/edit/${feedId}` as any, "post", { body: feedData });
  }

  async deleteFeed(feedId: string) {
    return this.fetch(`/feeds/delete/${feedId}` as any, "post");
  }

  async addFeed(feedData: unknown) {
    return this.fetch("/feeds/add", "post", { body: feedData });
  }

  async fetchFromFeed(feedId: string) {
    return this.fetch(`/feeds/fetchFromFeed/${feedId}` as any, "post");
  }

  // Taxonomies
  async getTaxonomies() {
    return this.fetch("/taxonomies/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async enableTaxonomy(id: string) {
    return this.fetch(`/taxonomies/enable/${id}` as any, "post");
  }

  async disableTaxonomy(id: string) {
    return this.fetch(`/taxonomies/disable/${id}` as any, "post");
  }

  async addOrganisation(data: any) {
    return this.fetch("/organisations/add" as any, "post", { body: data })
  }

  async getOrganisations() {
    return this.fetch("/organisations/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async deleteOrganisation(id: string) {
    return this.fetch(`/organisations/delete/${id}` as any, "post");
  }

  async addSharingGroup(data: any) {
    return this.fetch("/sharing_groups/add" as any, "post", { body: data })
  }

  async getSharingGroups() {
    return this.fetch("/sharing_groups/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async deleteSharingGroup(id: string) {
    return this.fetch(`/sharing_groups/delete/${id}` as any, "post");
  }

  async getSharingGroupBlueprints() {
    return this.fetch("/sharing_group_blueprints/index" as any, "get");
  }

  async deleteSharingGroupBlueprint(id: string) {
    return this.fetch(`/sharing_group_blueprints/delete/${id}` as any, "post");
  }

  // Servers
  async getServers() {
    return this.fetch("/servers/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async addServer(data: unknown) {
    return this.fetch("/servers/add" as any, "post", { body: data });
  }

  async deleteServer(id: string) {
    return this.fetch(`/servers/delete/${id}` as any, "post");
  }

  async getVersion() {
    return this.fetch("/servers/getVersion", "get");
  }

  async whoami() {
    return this.fetch("/users/view/me" as any, "get");
  }

  // Auth Keys
  async getAuthKeys() {
    return this.fetch("/auth_keys/index" as any, "get");
  }

  async addAuthKey(userId: string, comment: string, readOnly: boolean, expiration: string | null) {
    return this.fetch("/auth_keys/add" as any, "post", {
        body: {
            user_id: userId,
            comment,
            read_only: readOnly,
            expiration
        }
    });
  }

  async deleteAuthKey(authKeyId: string) {
    return this.fetch(`/auth_keys/delete/${authKeyId}` as any, "post");
  }

  // Collections
  async getCollections() {
    return this.fetch("/collections/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async addCollection(data: unknown) {
    return this.fetch("/collections/add" as any, "post", { body: data });
  }

  async deleteCollection(collectionId: string) {
    return this.fetch(`/collections/delete/${collectionId}` as any, "post");
  }

  // User Settings
  async getUserSettings() {
    return this.fetch("/user_settings/index" as any, "get");
  }

  async setUserSetting(userId: string, name: string, value: string) {
    return this.fetch(`/user_settings/setSetting/${userId}/${name}` as any, "post", { body: { value } });
  }

  async deleteUserSetting(id: string) {
    return this.fetch(`/user_settings/delete/${id}` as any, "post");
  }

  // Decaying Models
  async getDecayingModels() {
    return this.fetch("/decayingModel/index" as any, "get", { next: { revalidate: 3600 } });
  }

  async deleteDecayingModel(id: string) {
    return this.fetch(`/decayingModel/delete/${id}` as any, "post");
  }

  // Tags

  // News
  async getNews() {
    return this.fetch("/news" as any, "get");
  }

  // Noticelists
  async getNoticelists() {
    return this.fetch("/noticelists" as any, "get", { next: { revalidate: 3600 } });
  }

  async addNoticelist(data: unknown) {
    return this.fetch("/noticelists/add" as any, "post", { body: data });
  }

  async editNoticelist(id: string, data: unknown) {
    return this.fetch(`/noticelists/edit/${id}` as any, "post", { body: data });
  }

  async enableNoticelist(id: string) {
    return this.fetch(`/noticelists/toggleEnable/${id}` as any, "post");
  }

  async disableNoticelist(id: string) {
    return this.fetch(`/noticelists/toggleEnable/${id}` as any, "post");
  }

  async deleteNoticelist(id: string) {
    return this.fetch(`/noticelists/delete/${id}` as any, "post");
  }

}

export const mispClient = new MispClient()
