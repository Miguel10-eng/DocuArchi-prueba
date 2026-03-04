import styles from "../style/container.module.css";
import { useMemo } from "react";
import { Grid, Collapse } from "@mui/material";
import BuildCard from "../utils/BuildCard";

interface CardComponetProps{
  menuTree: [];
}

export default function CardComponent({ menuTree }: CardComponetProps) {


  const accesosDirectos = useMemo(() => {
    return BuildCard(menuTree).sort(
      (a, b) => (a.Orden ?? 0) - (b.Orden ?? 0)
    );
  }, [menuTree]);
  return (
    <Collapse in={open} timeout="auto" unmountOnExit>
      <Grid container spacing={2}>
        {accesosDirectos.map((item) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={item.IdMenuPrincipal}
          >
            <div
              className={styles.card}
              role="button"
              tabIndex={0}
            >
              {/* ICONO */}
              <div className={styles.iconContainer}>
                {item.Icono ? (
                  <i className={item.Icono} />
                ) : (
                  <i className="fa-solid fa-circle" />
                )}
              </div>

              {/* TEXTO */}
              <div className={styles.textContainer}>
                <span className={styles.title}>
                  {item.NombreModulo}
                </span>

                {/* {item.ToltipNode && (
                  <span className={styles.subtitle}>
                    {item.ToltipNode}
                  </span>
                )} */}
              </div>
            </div>
          </Grid>
        ))}
      </Grid>
    </Collapse>
  );
}