import { describe, expect, it } from "vitest";
import { MobileAppChannel } from "./channels/mobile-app-channel";
import { TvChannel } from "./channels/tv-channel";
import { WebChannel } from "./channels/web-channel";
import { createNews } from "./news";
import { NewsAgency } from "./news-agency";
import type { Notification } from "./notification";

function createNewsroom() {
  const received: Notification[] = [];
  const deliver = (notification: Notification) => received.push(notification);
  const channels = {
    web: new WebChannel(deliver),
    tv: new TvChannel(deliver),
    app: new MobileAppChannel(deliver),
  };
  return { agency: new NewsAgency(), channels, received };
}

describe("NewsAgency", () => {
  it("notifies every subscribed channel once per news", () => {
    const { agency, channels, received } = createNewsroom();
    Object.values(channels).forEach((channel) => agency.subscribe(channel));

    agency.publish(createNews("Reportero 1", "La bolsa ha caído"));

    expect(received.map((notification) => notification.text)).toEqual([
      "Web – La bolsa ha caído (por Reportero 1)",
      "TV – ÚLTIMA HORA: LA BOLSA HA CAÍDO",
      "App – 🔔 Reportero 1: La bolsa ha caído",
    ]);
  });

  it("stops notifying a channel after it unsubscribes", () => {
    const { agency, channels, received } = createNewsroom();
    agency.subscribe(channels.web);
    agency.subscribe(channels.app);

    agency.unsubscribe(channels.app);
    agency.publish(createNews("Reportero 3", "El Real Madrid de nuevo gana la Champions"));

    expect(received.map((notification) => notification.channelId)).toEqual(["web"]);
  });

  it("ignores duplicate subscriptions of the same channel", () => {
    const { agency, channels, received } = createNewsroom();
    agency.subscribe(channels.tv);
    agency.subscribe(channels.tv);

    agency.publish(createNews("Reportero 2", "Nueva ley de vivienda"));

    expect(received).toHaveLength(1);
  });

  it("publishes to nobody when there are no subscribers", () => {
    const { agency, received } = createNewsroom();

    agency.publish(createNews("Reportero 4", "Llueve en Madrid"));

    expect(received).toEqual([]);
  });
});
