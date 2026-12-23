import { Localized, Message } from "@/components/i18n/LocaleText";
import { Section } from "@/components/ui/Section";
import { SocialIcon } from "@/components/ui/SocialIcon";
import styles from "@/components/home/home.module.css";
import { socials } from "@/data/socials";

export default function HomePage() {
  return (
    <div className={styles.home} data-home="">
      <div className={styles.homeInner}>
        <div className={styles.hero}>
          <h1 className={styles.kicker}>
            <Message pick={(copy) => copy.home.hello} />{" "}
            <span className={styles.name}>
              <Message pick={(copy) => copy.name} />
            </span>
          </h1>
          <p className={styles.tagline}>
            <Message pick={(copy) => copy.tagline} />
          </p>
        </div>

        <div className={styles.sections}>
          <Section title={<Message pick={(copy) => copy.home.iAm} />}>
            <div className={styles.list}>
              <p>
                <Message pick={(copy) => copy.home.iAmBody} />
              </p>
            </div>
          </Section>

          <Section title={<Message pick={(copy) => copy.home.about} />}>
            <div className={styles.list}>
              <p>
                <Message pick={(copy) => copy.home.aboutBody} />
              </p>
              <p>
                <Message pick={(copy) => copy.home.aboutStats} />
              </p>
            </div>
          </Section>

          <Section title={<Message pick={(copy) => copy.home.findMe} />} align="center">
            <div className={styles.socialGrid}>
              {socials.map((item) => {
                const mail = item.href.startsWith("mailto:");
                return (
                  <a
                    key={item.href}
                    className={styles.socialItem}
                    href={item.href}
                    target={mail ? undefined : "_blank"}
                    rel={mail ? "me" : "me noopener nofollow noreferrer"}
                    style={{ ["--brand-color" as string]: item.brandColor }}
                  >
                    <SocialIcon name={item.icon} className={styles.socialIcon} />
                    <Localized text={item.label} />
                  </a>
                );
              })}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
