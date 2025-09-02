import type { Schema, Struct } from '@strapi/strapi';

export interface HeroSectionCta extends Struct.ComponentSchema {
  collectionName: 'components_hero_section_ctas';
  info: {
    displayName: 'cta';
  };
  attributes: {
    text: Schema.Attribute.String;
    url: Schema.Attribute.String;
  };
}

export interface HeroSectionHeroItems extends Struct.ComponentSchema {
  collectionName: 'components_hero_section_hero_items';
  info: {
    displayName: 'Hero Slide';
  };
  attributes: {
    background_media: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios'
    >;
    cta: Schema.Attribute.Component<'hero-section.cta', true>;
    headline: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    media_type: Schema.Attribute.Enumeration<['image', 'video']>;
    order: Schema.Attribute.Integer;
    subheadline: Schema.Attribute.Text;
  };
}

export interface TeamSocialLinks extends Struct.ComponentSchema {
  collectionName: 'components_team_social_links';
  info: {
    displayName: 'Social Links';
  };
  attributes: {
    type: Schema.Attribute.Enumeration<['email', 'phone', 'whatsapp']>;
    value: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'hero-section.cta': HeroSectionCta;
      'hero-section.hero-items': HeroSectionHeroItems;
      'team.social-links': TeamSocialLinks;
    }
  }
}
