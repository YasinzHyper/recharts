import{R as e}from"./iframe-BIHmtA2N.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CkbiAnCJ.js";import{R as h}from"./zIndexSlice-C0ES_mdy.js";import{C as g}from"./ComposedChart-BGFgud_s.js";import{L as x}from"./Line-CUaRwU-M.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BRzTu2Fz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BdpR2gqG.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-BUNYTjmt.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CU4S6i35.js";import"./index-D9hlA6ac.js";import"./index-NRiXMgD2.js";import"./Layer-BHn-6brr.js";import"./Text-Dt5x-5Cn.js";import"./ZIndexLayer-CALCtm4O.js";import"./Label-CUzYTQzY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DfOtQy29.js";import"./types-C2Obrqh6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-EGoRxCl1.js";import"./index-6_O0MHX7.js";import"./index-C3hx7YeG.js";import"./axisSelectors-DEMGcOml.js";import"./RechartsWrapper-DHbSedXi.js";import"./index-DV2GD1_9.js";import"./fillDefinitions-CR5HiSbu.js";import"./CartesianChart-CJv9DQTv.js";import"./chartDataContext-ohQo2MIZ.js";import"./CategoricalChart-zMMIWHUe.js";import"./once-Cymp7K-m.js";import"./Curve-Bukf6Qov.js";import"./step-1QH01R3V.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DLrVHNib.js";import"./dataEntryStyles-DRCJciFj.js";import"./ActivePoints-DXJSXmzk.js";import"./Dot-Va_eP3MM.js";import"./Symbols-BtAYe0LD.js";import"./symbol-CKudb6z9.js";import"./activeStyles-CD9JS1JT.js";import"./ErrorBarContext-CPJZs7x0.js";import"./SetGraphicalItem-BHhrCcOn.js";import"./useIsDotOffScreen-Dxmq5QZS.js";import"./ActiveShapeUtils-C_2syBcX.js";import"./useEffectiveDataKey-DqVRdfS8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-3voSIByg.js";import"./Rectangle-B4kXMmAI.js";import"./util-Dxo8gN5i.js";import"./Sector-BN2llZSa.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
