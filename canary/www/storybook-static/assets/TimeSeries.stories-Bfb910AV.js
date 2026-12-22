import{R as e}from"./iframe-BwxvmasO.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BE3XbI2t.js";import{R as h}from"./zIndexSlice-OeoehqgX.js";import{C as g}from"./ComposedChart-CFAnQ3wF.js";import{L as x}from"./Line-44SRnMgZ.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-ZI7qbAxm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CSLOXKWX.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Cd_oZKbl.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-BBiklDFK.js";import"./index-BhDrJ4K3.js";import"./index-BL-z77cI.js";import"./Layer-SKlGMdyM.js";import"./Text-BlS1f3Tv.js";import"./ZIndexLayer-CW1pZUa9.js";import"./Label-BW4W5TrR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DD75-Mzh.js";import"./types-CYNM6gIW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DoxxjD6a.js";import"./index-Di7gJeAy.js";import"./index-C3Ung9a5.js";import"./axisSelectors-BJvmYUuP.js";import"./RechartsWrapper-5BbnX7px.js";import"./index-C8uSausM.js";import"./fillDefinitions-Bu4UiI3a.js";import"./CartesianChart-B31uQ8c8.js";import"./chartDataContext-FQ3vTSri.js";import"./CategoricalChart-MgyvOtv8.js";import"./getMaxDotSize-Cn28czqb.js";import"./dataEntryStyles-CKwCDeMV.js";import"./Curve-CLQC80wR.js";import"./step-DcuUm-9v.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B4wb4ruk.js";import"./ActivePoints-wocTXdS6.js";import"./Dot-BEz1I-rx.js";import"./Symbols-BdxM18WG.js";import"./symbol-B3mOho1i.js";import"./activeStyles-SH6DOaRh.js";import"./ErrorBarContext-Aw4ut3Zt.js";import"./SetGraphicalItem-CzQzu6b3.js";import"./ActiveShapeUtils-CRkNUe-Q.js";import"./useEffectiveDataKey-DHTNAmJD.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D9I8g2nM.js";import"./Rectangle-Biah5BBS.js";import"./util-Dxo8gN5i.js";import"./Sector-Bnl9UU-Y.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
